# Keep MainActivity & Android WebView callbacks intact under aggressive R8 optimization
-keep public class com.sunkencity.rpg.MainActivity {
    public protected *;
}

-keepclassmembers class * extends android.webkit.WebViewClient {
    public *;
}
-keepclassmembers class * extends android.webkit.WebChromeClient {
    public *;
}
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod

# Suppress harmless optional Kotlin/Coroutines debug probes warnings during R8
-dontwarn kotlinx.coroutines.debug.**
-dontwarn org.slf4j.**
