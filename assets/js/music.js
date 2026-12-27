/* Orchestra music player from ariefz.xyz (experience.js), music-only extract.
   Tracks stream from ariefz.xyz/public/music (same files as ariefz.xyz/history). */
(function () {
  'use strict';
  var musicButton = document.querySelector('[data-music-toggle]');
  var musicPanel = document.querySelector('[data-music-panel]');
  var musicFullscreen = document.querySelector('[data-music-fullscreen]');
  var musicBackdrop = document.querySelector('[data-music-backdrop]');
  var musicClose = document.querySelector('[data-music-close]');
  var musicStop = document.querySelector('[data-music-stop]');
  var musicPrevious = document.querySelector('[data-music-prev]');
  var musicNext = document.querySelector('[data-music-next]');
  var musicRepeat = document.querySelector('[data-music-repeat]');
  var musicRepeatMark = document.querySelector('[data-music-repeat-mark]');
  var musicMode = document.querySelector('[data-music-mode]');
  var musicNow = document.querySelector('[data-music-now]');
  var musicCount = document.querySelector('[data-music-count]');
  var musicStatus = document.querySelector('[data-music-status]');
  var audio = document.querySelector('[data-music-audio]');
  var musicSeek = document.querySelector('[data-music-seek]');
  var musicCurrent = document.querySelector('[data-music-current]');
  var musicDuration = document.querySelector('[data-music-duration]');
  var trackList = document.querySelector('[data-music-track-list]') || document.querySelector('.music-tracks');
  var trackButtons = Array.prototype.slice.call(document.querySelectorAll('[data-music-track]'));
  var selectedTrack = readStorage('ariefz-music-track') || 'waltz-2';
  var musicEnabled = readStorage('ariefz-music-enabled') !== 'false';
  var shuffleEnabled = readStorage('ariefz-music-shuffle') === 'true';
  var repeatMode = ['off', 'one', 'all'].indexOf(readStorage('ariefz-music-repeat')) >= 0 ? readStorage('ariefz-music-repeat') : 'off';
  var musicShuffle = document.querySelector('[data-music-shuffle]');
  var playing = false;
  var autoplayPending = false;
  var panelCloseTimer = null;
  var restoredPosition = false;
  var failedTracks = {};
  var scrubbing = false;
  var wasPlayingBeforeScrub = false;
  var tracks = {
    'waltz-2': {
      label: 'Waltz No. 2',
      src: 'https://www.ariefz.xyz/public/music/waltz-no-2.mp3'
    },
    'forsaken-waltz': {
      label: 'The Forsaken Waltz',
      src: 'https://www.ariefz.xyz/public/music/forsaken-waltz.mp3'
    },
    'enemies-to-lovers': {
      label: 'Enemies to Lovers',
      src: 'https://www.ariefz.xyz/public/music/enemies-to-lovers.mp3'
    },
    'town-ocean-view': {
      label: 'A Town with an Ocean View',
      src: 'https://www.ariefz.xyz/public/music/town-with-an-ocean-view.mp3'
    },
    'nostalgia': {
      label: 'Nostalgia',
      src: 'https://www.ariefz.xyz/public/music/nostalgia.mp3'
    },
    'succession': {
      label: 'Succession',
      src: 'https://www.ariefz.xyz/public/music/succession.mp3'
    },
    'melting-waltz': {
      label: 'Melting Waltz',
      src: 'https://www.ariefz.xyz/public/music/melting-waltz.mp3'
    },
    'remember-vito-andolini': {
      label: 'Remember Vito Andolini',
      src: 'https://www.ariefz.xyz/public/music/remember-vito-andolini.mp3'
    },
    'to-vals-to-gamou': {
      label: 'To Vals To Gamou',
      src: 'https://www.ariefz.xyz/public/music/to-vals-to-gamou.mp3'
    },
    'when-dream-come-true': {
      label: 'When Dream Come True',
      src: 'https://www.ariefz.xyz/public/music/when-dream-come-true.mp3'
    },
    'felitsa': {
      label: 'Felitsa',
      src: 'https://www.ariefz.xyz/public/music/felitsa.mp3'
    },
    'man-of-the-world': {
      label: 'Man of the World',
      src: 'https://www.ariefz.xyz/public/music/man-of-the-world.mp3'
    },
    'one-mans-dream': {
      label: "One Man's Dream",
      src: 'https://www.ariefz.xyz/public/music/one-mans-dream.mp3'
    },
    'swan-lake': {
      label: 'Swan Lake',
      src: 'https://www.ariefz.xyz/public/music/swan-lake.mp3'
    },
    'valse-du-palais-2': {
      label: 'Valse du palais 2',
      src: 'https://www.ariefz.xyz/public/music/valse-du-palais-2.mp3'
    },
    'valse-sentimentale-no-2': {
      label: 'Valse Sentimentale No. 2',
      src: 'https://www.ariefz.xyz/public/music/valse-sentimentale-no-2.mp3'
    },
    'beethoven-virus': {
      label: 'Beethoven Virus',
      src: 'https://www.ariefz.xyz/public/music/Beethoven Virus.mp3'
    },
    'bella-ciao': {
      label: 'Bella Ciao',
      src: 'https://www.ariefz.xyz/public/music/Bella Ciao.mp3'
    },
    'carol-of-the-bells': {
      label: 'Carol of the Bells',
      src: 'https://www.ariefz.xyz/public/music/Carol of the Bells.mp3'
    },
    'return-to-versailles': {
      label: 'Return to Versailles',
      src: 'https://www.ariefz.xyz/public/music/Return to Versailles.mp3'
    },
    'sadness-and-sorrow': {
      label: 'Sadness And Sorrow',
      src: 'https://www.ariefz.xyz/public/music/Sadness And Sorrow.mp3'
    },
    'serenade-to-spring': {
      label: 'Serenade To Spring',
      src: 'https://www.ariefz.xyz/public/music/Serenade To Spring.mp3'
    },
    'the-hidden-library': {
      label: 'The Hidden Library',
      src: 'https://www.ariefz.xyz/public/music/The Hidden Library.mp3'
    },
    'waltz-of-the-flowers': {
      label: 'Waltz of The Flowers',
      src: 'https://www.ariefz.xyz/public/music/Waltz of The Flowers.mp3'
    }
  };

  function readStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      // Controls still work when browser storage is unavailable.
    }
  }

  function setupMusicPanelEnhancements() {
    if (!musicPanel) return;
  }

  function updateRepeatUi() {
    if (!musicRepeat) return;
    var label = repeatMode === 'one' ? 'Ulang lagu ini' : repeatMode === 'all' ? 'Ulang seluruh playlist' : 'Mode ulang: mati';
    musicRepeat.classList.toggle('is-active', repeatMode !== 'off');
    musicRepeat.setAttribute('aria-label', label);
    musicRepeat.setAttribute('aria-pressed', repeatMode !== 'off' ? 'true' : 'false');
    musicRepeat.title = label;
    if (musicRepeatMark) musicRepeatMark.textContent = repeatMode === 'one' ? '1' : repeatMode === 'all' ? '∞' : '';
    if (musicMode) musicMode.textContent = repeatMode === 'one' ? 'Ulang lagu ini' : repeatMode === 'all' ? 'Ulang semua lagu' : shuffleEnabled ? 'Putar acak' : 'Putar normal';
  }

  function updateShuffleUi() {
    if (!musicShuffle) return;
    musicShuffle.classList.toggle('is-active', shuffleEnabled);
    musicShuffle.setAttribute('aria-pressed', shuffleEnabled ? 'true' : 'false');
    musicShuffle.setAttribute('aria-label', shuffleEnabled ? 'Nonaktifkan shuffle' : 'Aktifkan shuffle');
    musicShuffle.title = shuffleEnabled ? 'Shuffle aktif' : 'Shuffle';
    if (musicMode && repeatMode === 'off') musicMode.textContent = shuffleEnabled ? 'Putar acak' : 'Putar normal';
  }

  function getTrackIds() {
    return Object.keys(tracks);
  }

  function getPlayableTrackIds() {
    return getTrackIds().filter(function (id) { return !failedTracks[id]; });
  }

  function renderTrackButtons() {
    if (!trackList) return;
    var existing = {};
    Array.prototype.slice.call(trackList.querySelectorAll('[data-music-track]')).forEach(function (button) {
      existing[button.dataset.musicTrack] = true;
    });

    getTrackIds().forEach(function (id, index) {
      if (existing[id]) return;
      var button = document.createElement('button');
      var number = document.createElement('span');
      var label = document.createElement('strong');
      var icon = document.createElement('small');
      button.type = 'button';
      button.dataset.musicTrack = id;
      number.textContent = String(index + 1).padStart(2, '0');
      label.textContent = tracks[id].label;
      icon.setAttribute('aria-hidden', 'true');
      button.appendChild(number);
      button.appendChild(label);
      button.appendChild(icon);
      trackList.appendChild(button);
    });

    trackButtons = Array.prototype.slice.call(trackList.querySelectorAll('[data-music-track]'));
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    var totalSeconds = Math.floor(seconds);
    var minutes = Math.floor(totalSeconds / 60);
    var remainingSeconds = totalSeconds % 60;
    return minutes + ':' + String(remainingSeconds).padStart(2, '0');
  }

  function updateTimeline() {
    var duration = audio && Number.isFinite(audio.duration) ? audio.duration : 0;
    var currentTime = audio && Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    var progress = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;
    if (musicCurrent) musicCurrent.textContent = formatTime(currentTime);
    if (musicDuration) musicDuration.textContent = formatTime(duration);
    if (musicSeek) {
      musicSeek.disabled = duration <= 0;
      musicSeek.max = String(duration || 0);
      if (!scrubbing) musicSeek.value = String(Math.min(currentTime, duration || 0));
      musicSeek.style.setProperty('--music-progress', progress + '%');
      musicSeek.setAttribute('aria-valuetext', formatTime(currentTime) + ' dari ' + formatTime(duration));
    }
  }

  function restoreSavedPosition() {
    if (restoredPosition || !audio || !Number.isFinite(audio.duration)) return;
    restoredPosition = true;
    var savedTrack = readStorage('ariefz-music-position-track');
    var savedPosition = Number(readStorage('ariefz-music-position'));
    if (savedTrack !== selectedTrack || !Number.isFinite(savedPosition) || savedPosition <= 0) return;
    audio.currentTime = Math.min(savedPosition, Math.max(0, audio.duration - 0.25));
  }

  function getSelectedTrack() {
    if (!tracks[selectedTrack]) selectedTrack = 'waltz-2';
    return tracks[selectedTrack];
  }

  function setStatus(message) {
    if (musicStatus) musicStatus.textContent = message;
  }

  function updateTrackUi() {
    var track = getSelectedTrack();
    if (musicNow) musicNow.textContent = track.label;
    if (musicCount) musicCount.textContent = String(getTrackIds().length);
    trackButtons.forEach(function (button) {
      var buttonTrack = tracks[button.dataset.musicTrack];
      if (!buttonTrack) {
        button.hidden = true;
        return;
      }
      var selected = button.dataset.musicTrack === selectedTrack;
      button.classList.toggle('active', selected);
      button.classList.toggle('is-playing', selected && playing);
      button.classList.toggle('is-unavailable', Boolean(failedTracks[button.dataset.musicTrack]));
      button.setAttribute('aria-label', (selected && playing ? 'Jeda ' : 'Putar ') + buttonTrack.label);
    });
    writeStorage('ariefz-music-track', selectedTrack);
  }

  function updatePlaybackUi() {
    if (!musicButton || !musicStop) return;
    musicButton.classList.toggle('is-playing', playing);
    musicPanel.classList.toggle('is-playing', playing);
    musicButton.setAttribute('aria-label', playing ? 'Buka playlist, musik sedang diputar' : 'Buka playlist musik');
    musicStop.classList.toggle('is-playing', playing);
    musicStop.setAttribute('aria-label', playing ? 'Jeda musik' : 'Putar musik');
    updateShuffleUi();
    updateRepeatUi();
    updateTrackUi();
  }

  function loadSelectedTrack(resetPosition) {
    if (!audio) return false;
    var track = getSelectedTrack();
    var nextSrc = new URL(track.src, window.location.href).href;
    if (audio.src !== nextSrc) {
      restoredPosition = Boolean(resetPosition);
      audio.src = track.src;
      audio.load();
    } else if (resetPosition) {
      restoredPosition = true;
      audio.currentTime = 0;
    }
    if (resetPosition) updateTimeline();
    updateTrackUi();
    return true;
  }

  function stopMusic(persistChoice) {
    autoplayPending = false;
    if (audio) audio.pause();
    playing = false;
    if (persistChoice !== false) {
      musicEnabled = false;
      writeStorage('ariefz-music-enabled', 'false');
    }
    setStatus('Musik dijeda.');
    updatePlaybackUi();
  }

  function startMusic(options) {
    var opts = options || {};
    if (!loadSelectedTrack(Boolean(opts.reset))) {
      setStatus('Audio tidak didukung browser.');
      return Promise.resolve(false);
    }

    if (!opts.autoplay) {
      musicEnabled = true;
      writeStorage('ariefz-music-enabled', 'true');
    }

    var playPromise = audio.play();
    if (!playPromise || typeof playPromise.then !== 'function') {
      playing = true;
      autoplayPending = false;
      setStatus('Musik diputar.');
      updatePlaybackUi();
      return Promise.resolve(true);
    }

    return playPromise.then(function () {
      playing = true;
      autoplayPending = false;
      setStatus('Musik diputar.');
      updatePlaybackUi();
      return true;
    }).catch(function () {
      playing = false;
      autoplayPending = Boolean(opts.autoplay);
      setStatus(opts.autoplay
        ? 'Autoplay diblokir browser. Klik sekali di halaman untuk mulai.'
        : 'Audio belum dapat diputar. Coba tombol musik lagi.');
      updatePlaybackUi();
      return false;
    });
  }

  function selectRandomTrack() {
    var ids = getPlayableTrackIds();
    if (!ids.length) {
      setStatus('Tidak ada track yang dapat diputar.');
      return Promise.resolve(false);
    }
    if (ids.length === 1 && ids[0] === selectedTrack) return startMusic({ reset: true });

    var nextTrack = selectedTrack;
    while (nextTrack === selectedTrack) {
      nextTrack = ids[Math.floor(Math.random() * ids.length)];
    }
    selectedTrack = nextTrack;
    updateTrackUi();
    return startMusic({ reset: true });
  }

  function playNextTrack(fromEnded) {
    var ids = getPlayableTrackIds();
    if (!ids.length) return;
    if (fromEnded && repeatMode === 'one') { startMusic({ reset: true }); return; }
    if (fromEnded && repeatMode === 'off' && !shuffleEnabled && ids.indexOf(selectedTrack) === ids.length - 1) {
      stopMusic(false);
      return;
    }

    if (shuffleEnabled && ids.length > 1) {
      selectRandomTrack();
      return;
    }

    var currentIndex = ids.indexOf(selectedTrack);
    selectedTrack = ids[(currentIndex + 1 + ids.length) % ids.length];
    startMusic({ reset: true });
  }

  function playPreviousTrack() {
    if (audio && audio.currentTime > 3) { audio.currentTime = 0; return; }
    var ids = getPlayableTrackIds();
    if (!ids.length) return;
    var currentIndex = ids.indexOf(selectedTrack);
    selectedTrack = ids[(currentIndex - 1 + ids.length) % ids.length];
    startMusic({ reset: true });
  }

  function tryAutoplayAfterInteraction(event) {
    if (event && event.target && event.target.closest && event.target.closest('.experience-controls')) return;
    if (!autoplayPending || !musicEnabled) return;
    startMusic({ autoplay: true });
  }

  function setMusicFullscreen(enabled) {
    if (!musicPanel || !musicFullscreen) return;
    var full = Boolean(enabled);
    musicPanel.classList.toggle('is-fullscreen', full);
    document.body.classList.toggle('music-panel-fullscreen', full && !musicPanel.hidden);
    musicFullscreen.setAttribute('aria-pressed', full ? 'true' : 'false');
    musicFullscreen.setAttribute('aria-label', full ? 'Kecilkan Music' : 'Perbesar Music ke fullscreen');
    musicFullscreen.title = full ? 'Minimize' : 'Fullscreen';
    musicPanel.scrollTop = 0;
  }

  function openMusicPanel() {
    if (!musicPanel || !musicButton) return;
    if (panelCloseTimer) {
      window.clearTimeout(panelCloseTimer);
      panelCloseTimer = null;
    }
    musicPanel.hidden = false;
    setMusicFullscreen(false);
    if (musicBackdrop) {
      musicBackdrop.hidden = false;
      window.requestAnimationFrame(function () { musicBackdrop.classList.add('is-visible'); });
    }
    document.body.classList.add('music-panel-open');
    musicButton.setAttribute('aria-expanded', 'true');
  }

  function closeMusicPanel() {
    if (!musicPanel || !musicButton) return;
    musicPanel.hidden = true;
    setMusicFullscreen(false);
    if (musicBackdrop) {
      musicBackdrop.classList.remove('is-visible');
      panelCloseTimer = window.setTimeout(function () {
        musicBackdrop.hidden = true;
        panelCloseTimer = null;
      }, 190);
    }
    document.body.classList.remove('music-panel-open');
    musicButton.setAttribute('aria-expanded', 'false');
  }

  setupMusicPanelEnhancements();
  renderTrackButtons();

  if (audio) {
    audio.volume = 0.42;
    audio.preload = 'metadata';
    audio.addEventListener('loadedmetadata', function () {
      delete failedTracks[selectedTrack];
      restoreSavedPosition();
      updateTimeline();
      updateTrackUi();
    });
    audio.addEventListener('durationchange', updateTimeline);
    audio.addEventListener('timeupdate', updateTimeline);
    audio.addEventListener('emptied', updateTimeline);
    audio.addEventListener('play', function () {
      playing = true;
      updatePlaybackUi();
    });
    audio.addEventListener('pause', function () {
      playing = false;
      updatePlaybackUi();
    });
    audio.addEventListener('ended', function () { playNextTrack(true); });
    audio.addEventListener('error', function () {
      playing = false;
      failedTracks[selectedTrack] = true;
      setStatus('Track tidak tersedia. Melewati ke lagu berikutnya.');
      updatePlaybackUi();
      if (getPlayableTrackIds().length) {
        window.setTimeout(function () { playNextTrack(false); }, 80);
      }
    });
  }

  if (musicSeek) {
    var beginScrub = function () {
      if (!scrubbing) wasPlayingBeforeScrub = Boolean(audio && !audio.paused);
      scrubbing = true;
    };
    musicSeek.addEventListener('pointerdown', beginScrub);
    musicSeek.addEventListener('touchstart', beginScrub, { passive: true });
    musicSeek.addEventListener('input', function () {
      beginScrub();
      if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
      var previewTime = Number(musicSeek.value);
      if (!Number.isFinite(previewTime)) return;
      previewTime = Math.min(audio.duration, Math.max(0, previewTime));
      if (musicCurrent) musicCurrent.textContent = formatTime(previewTime);
      musicSeek.style.setProperty('--music-progress', ((previewTime / audio.duration) * 100) + '%');
      musicSeek.setAttribute('aria-valuetext', formatTime(previewTime) + ' dari ' + formatTime(audio.duration));
    });
    musicSeek.addEventListener('change', function () {
      var resume = wasPlayingBeforeScrub || playing;
      scrubbing = false;
      wasPlayingBeforeScrub = false;
      if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) { updateTimeline(); return; }
      var nextTime = Number(musicSeek.value);
      if (!Number.isFinite(nextTime)) { updateTimeline(); return; }
      try {
        audio.currentTime = Math.min(Math.max(0, audio.duration - 0.25), Math.max(0, nextTime));
      } catch (error) { /* seek rejected; keep current position */ }
      if (resume && audio.paused) {
        var playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(function () {});
      }
      updateTimeline();
    });
    musicSeek.addEventListener('pointercancel', function () {
      scrubbing = false;
      wasPlayingBeforeScrub = false;
      updateTimeline();
    });
  }

  updateTrackUi();
  updatePlaybackUi();
  updateTimeline();
  loadSelectedTrack(false);

  if (musicButton) {
    musicButton.addEventListener('click', function () {
      if (musicPanel && !musicPanel.hidden) closeMusicPanel();
      else openMusicPanel();
    });
  }

  if (musicClose) musicClose.addEventListener('click', closeMusicPanel);
  if (musicFullscreen) musicFullscreen.addEventListener('click', function () {
    setMusicFullscreen(!musicPanel.classList.contains('is-fullscreen'));
  });
  var musicJump = document.querySelector('[data-music-jump]');
  if (musicJump) musicJump.addEventListener('click', function () {
    var playlistHeading = document.getElementById('music-playlist-heading');
    if (playlistHeading) playlistHeading.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start'
    });
  });
  if (musicBackdrop) musicBackdrop.addEventListener('click', closeMusicPanel);
  if (musicStop) {
    musicStop.addEventListener('click', function () {
      if (playing) stopMusic();
      else startMusic();
    });
  }
  if (musicPrevious) musicPrevious.addEventListener('click', playPreviousTrack);
  if (musicNext) musicNext.addEventListener('click', function () { playNextTrack(false); });
  if (musicRepeat) musicRepeat.addEventListener('click', function () {
    repeatMode = repeatMode === 'off' ? 'one' : repeatMode === 'one' ? 'all' : 'off';
    writeStorage('ariefz-music-repeat', repeatMode);
    updateRepeatUi();
    setStatus(musicRepeat.getAttribute('aria-label'));
  });
  if (musicShuffle) {
    musicShuffle.addEventListener('click', function () {
      shuffleEnabled = !shuffleEnabled;
      writeStorage('ariefz-music-shuffle', shuffleEnabled ? 'true' : 'false');
      updateShuffleUi();
      if (shuffleEnabled) {
        setStatus('Shuffle aktif. Memilih lagu acak.');
        selectRandomTrack();
      } else {
        setStatus('Shuffle nonaktif.');
      }
    });
  }

  trackButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      selectedTrack = button.dataset.musicTrack;
      delete failedTracks[selectedTrack];
      updateTrackUi();
      startMusic({ reset: true });
    });
  });

  document.addEventListener('pointerdown', tryAutoplayAfterInteraction, { passive: true });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && musicPanel && !musicPanel.hidden) closeMusicPanel();
    tryAutoplayAfterInteraction();
  });

  window.addEventListener('pagehide', function () {
    if (!audio) return;
    writeStorage('ariefz-music-position-track', selectedTrack);
    writeStorage('ariefz-music-position', String(Number.isFinite(audio.currentTime) ? audio.currentTime : 0));
    audio.pause();
  });

  if (musicEnabled) {
    window.setTimeout(function () { startMusic({ autoplay: true }); }, 250);
  } else {
    setStatus('Musik siap diputar.');
  }
})();
