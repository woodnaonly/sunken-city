package com.sunkencity.rpg;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;

import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.widget.TextView;

import androidx.webkit.WebViewAssetLoader;

import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.RuntimeEnvironment;
import org.robolectric.android.controller.ActivityController;
import org.robolectric.annotation.Config;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.List;

@RunWith(RobolectricTestRunner.class)
@Config(sdk = {28, 31, 34})
public class ApkInstallAndLaunchTest {

    @Test
    public void verifyLauncherIconVisibleInSystemLauncher() throws Exception {
        Context app = RuntimeEnvironment.getApplication();
        PackageManager pm = app.getPackageManager();

        // Simulate Android Home Screen Launcher querying MAIN + CATEGORY_LAUNCHER
        Intent launcherIntent = new Intent(Intent.ACTION_MAIN);
        launcherIntent.addCategory(Intent.CATEGORY_LAUNCHER);
        launcherIntent.setPackage("com.sunkencity.rpg");

        List<ResolveInfo> resolved = pm.queryIntentActivities(launcherIntent, 0);
        assertNotNull("Launcher query result must not be null", resolved);
        assertFalse("Launcher MUST find at least 1 launchable icon activity!", resolved.isEmpty());
        assertEquals("com.sunkencity.rpg.MainActivity", resolved.get(0).activityInfo.name);
        assertTrue("MainActivity must be exported for Launcher", resolved.get(0).activityInfo.exported);

        // Verify launcher icon drawable resolves without Resources$NotFoundException
        ResolveInfo launcherEntry = resolved.get(0);
        CharSequence label = launcherEntry.loadLabel(pm);
        assertNotNull("Launcher label must resolve", label);
        assertTrue("Launcher label must not be empty", label.length() > 0);
        Drawable launcherIcon = launcherEntry.loadIcon(pm);
        assertNotNull("Launcher ResolveInfo.loadIcon(pm) must decode adaptive icon XML + PNG cleanly", launcherIcon);
        assertTrue("Adaptive launcher icon intrinsic width must be > 0", launcherIcon.getIntrinsicWidth() > 0);
        Drawable directResIcon = app.getDrawable(app.getApplicationInfo().icon);
        assertNotNull("Direct R.mipmap.ic_launcher must inflate AdaptiveIconDrawable cleanly", directResIcon);
        System.out.println("VERIFIED LAUNCHER ENTRY -> pkg=" + app.getPackageName()
                + " activity=" + launcherEntry.activityInfo.name
                + " label=" + label
                + " iconClass=" + directResIcon.getClass().getName()
                + " size=" + directResIcon.getIntrinsicWidth() + "x" + directResIcon.getIntrinsicHeight());
    }

    @Test
    public void verifyFullActivityBootLifecycleWebViewAndAssets() throws Exception {
        try (ActivityController<MainActivity> controller = Robolectric.buildActivity(MainActivity.class)) {
            MainActivity activity = controller.create().start().resume().visible().get();
            assertNotNull(activity);
            assertFalse("Activity must not be finishing on startup", activity.isFinishing());

            activity.onWindowFocusChanged(true);

            // Confirm root container has a real WebView and NOT the fallback error TextView
            View content = activity.findViewById(android.R.id.content);
            assertNotNull(content);
            WebView foundWebView = findWebView(content);
            assertNotNull("WebView must be instantiated and mounted without error fallback", foundWebView);
            assertNullOrNoErrorText(content);

            // Verify WebViewAssetLoader serves full self-contained game HTML offline
            WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                    .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(activity))
                    .build();
            WebResourceResponse resp = loader.shouldInterceptRequest(
                    Uri.parse("https://appassets.androidplatform.net/assets/index.html")
            );
            assertNotNull("WebViewAssetLoader must intercept game index.html", resp);
            assertEquals("text/html", resp.getMimeType());

            String html;
            try (InputStream is = resp.getData(); ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                byte[] buf = new byte[8192];
                int r;
                while ((r = is.read(buf)) != -1) {
                    bos.write(buf, 0, r);
                }
                html = bos.toString(StandardCharsets.UTF_8.name());
            }
            assertTrue("Game HTML must exceed 500KB with inlined assets", html.length() > 500_000);
            assertTrue("Game HTML must contain WaterworldRPG engine", html.contains("WaterworldRPG"));
            assertTrue("Game HTML must contain V5_RPG_ASSETS", html.contains("V5_RPG_ASSETS"));
            assertTrue("Game HTML must contain Android back hook", html.contains("__handleAndroidBack"));

            // Test Back navigation & state save/destroy lifecycle without crash
            activity.getOnBackPressedDispatcher().onBackPressed();
            Bundle outState = new Bundle();
            controller.saveInstanceState(outState).pause().stop().destroy();
        }
    }

    private WebView findWebView(View v) {
        if (v instanceof WebView) return (WebView) v;
        if (v instanceof ViewGroup) {
            ViewGroup vg = (ViewGroup) v;
            for (int i = 0; i < vg.getChildCount(); i++) {
                WebView found = findWebView(vg.getChildAt(i));
                if (found != null) return found;
            }
        }
        return null;
    }

    private void assertNullOrNoErrorText(View v) {
        if (v instanceof TextView && !(v instanceof android.widget.Button)) {
            String txt = ((TextView) v).getText() != null ? ((TextView) v).getText().toString() : "";
            assertFalse("Fallback error screen was triggered: " + txt, txt.contains("启动诊断信息"));
        }
        if (v instanceof ViewGroup) {
            ViewGroup vg = (ViewGroup) v;
            for (int i = 0; i < vg.getChildCount(); i++) {
                assertNullOrNoErrorText(vg.getChildAt(i));
            }
        }
    }
}
