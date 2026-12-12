package com.gantan.app;

import android.speech.tts.TextToSpeech;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/** Korean text-to-speech for the WebView, which has no speechSynthesis. */
@CapacitorPlugin(name = "KoTts")
public class KoTtsPlugin extends Plugin {
    private TextToSpeech tts;
    private boolean initDone = false;
    private boolean koreanOk = false;
    private final List<PluginCall> waiting = new ArrayList<>();

    @Override
    public void load() {
        tts = new TextToSpeech(getContext(), status -> {
            if (status == TextToSpeech.SUCCESS) {
                int r = tts.setLanguage(Locale.KOREAN);
                koreanOk = r >= TextToSpeech.LANG_AVAILABLE;
            }
            synchronized (waiting) {
                initDone = true;
                for (PluginCall c : waiting) resolveAvailability(c);
                waiting.clear();
            }
        });
    }

    private void resolveAvailability(PluginCall call) {
        JSObject o = new JSObject();
        o.put("available", koreanOk);
        call.resolve(o);
    }

    @PluginMethod
    public void isAvailable(PluginCall call) {
        synchronized (waiting) {
            if (initDone) resolveAvailability(call);
            else waiting.add(call);
        }
    }

    @PluginMethod
    public void speak(PluginCall call) {
        String text = call.getString("text", "");
        float rate = call.getFloat("rate", 0.9f);
        if (!initDone || !koreanOk || text.isEmpty()) {
            call.reject("unavailable");
            return;
        }
        tts.setLanguage(Locale.KOREAN);
        tts.setSpeechRate(rate);
        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "ko-" + System.nanoTime());
        call.resolve();
    }

    @Override
    protected void handleOnDestroy() {
        if (tts != null) {
            tts.stop();
            tts.shutdown();
        }
    }
}
