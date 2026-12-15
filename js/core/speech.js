/* Giọng đọc (Text-to-Speech) và nhận giọng nói (Speech Recognition) của trình duyệt. */
(function (App) {
  'use strict';
  const synth = window.speechSynthesis;
  let voices = [];

  function loadVoices() {
    if (!synth) return;
    voices = synth.getVoices().filter((v) => /^en[-_]/i.test(v.lang));
  }
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }

  function pickVoice() {
    if (!voices.length) loadVoices(); // Android đôi khi nạp danh sách giọng muộn
    const want = App.store.get().settings.voice;
    if (want) { const v = voices.find((x) => x.voiceURI === want); if (v) return v; }
    return voices.find((v) => /en-US/i.test(v.lang) && /natural|online|google/i.test(v.name))
      || voices.find((v) => /en-US/i.test(v.lang))
      || voices.find((v) => /en-GB/i.test(v.lang)) || voices[0] || null;
  }

  /** Đọc to câu tiếng Anh. rateMul: 0.7 = chậm. Trả về Promise khi đọc xong */
  function speak(text, rateMul = 1) {
    return new Promise((resolve) => {
      if (!synth || !text) return resolve();
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = pickVoice();
      if (v) u.voice = v;
      u.lang = v ? v.lang : 'en-US';
      u.rate = (App.store.get().settings.rate || 1) * rateMul;
      u.onend = u.onerror = () => resolve();
      synth.speak(u);
      // Một số trình duyệt không gọi onend: hết giờ thì coi như xong
      setTimeout(resolve, 600 + text.length * 120);
    });
  }
  function stop() { if (synth) synth.cancel(); }

  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canListen = !!Rec;
  let current = null;

  /** Nghe người học nói (tiếng Anh). onInterim(text) gọi liên tục. Trả về Promise<string> */
  function listen({ onInterim } = {}) {
    return new Promise((resolve, reject) => {
      if (!Rec) return reject(new Error('unsupported'));
      stop();
      const r = new Rec();
      current = r;
      r.lang = 'en-US';
      r.interimResults = true;
      r.maxAlternatives = 3;
      r.continuous = false;
      let finalText = '', best = '';
      r.onresult = (e) => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const res = e.results[i];
          if (res.isFinal) finalText += res[0].transcript + ' ';
          else interim += res[0].transcript;
        }
        best = (finalText + interim).trim();
        onInterim && onInterim(best);
      };
      r.onerror = (e) => { current = null; if (e.error === 'no-speech') resolve(''); else reject(new Error(e.error)); };
      r.onend = () => { current = null; resolve((finalText || best).trim()); };
      try { r.start(); } catch (e) { reject(e); }
    });
  }
  function stopListening() { if (current) try { current.stop(); } catch (e) {} }

  App.speech = { speak, stop, listen, stopListening, canListen, get voices() { loadVoices(); return voices; }, hasTTS: !!synth };
})(window.App);
