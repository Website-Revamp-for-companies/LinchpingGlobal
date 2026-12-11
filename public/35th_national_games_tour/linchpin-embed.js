(function () {
    var requestedMuted = false;
    var boundRoot = null;
    var revealScheduled = false;

    function removePublisherBranding() {
        document.querySelectorAll('body *').forEach(function (element) {
            var text = element.childElementCount === 0 ? (element.textContent || '').trim() : '';
            var label = [element.getAttribute('aria-label'), element.getAttribute('title'), element.getAttribute('alt')].filter(Boolean).join(' ');
            if (/(3d\s?vista|academic|created\s+(by|with))/i.test(text + ' ' + label)) {
                element.style.setProperty('display', 'none', 'important');
                element.setAttribute('aria-hidden', 'true');
            }
        });
    }

    function getRootPlayer() {
        return window.tour && window.tour.player && window.tour.player.getById('rootPlayer');
    }

    function report(root) {
        var muted = root ? Boolean(root.get('mute')) : requestedMuted;
        window.parent.postMessage({type: 'linchpin-tour-audio-state', muted: muted}, '*');
    }

    function applyAudioState() {
        var root = getRootPlayer();
        if (!root) return false;
        if (boundRoot !== root) {
            root.bind('mute_changed', function () { report(root); });
            boundRoot = root;
        }
        root.set('mute', requestedMuted);
        document.querySelectorAll('audio, video').forEach(function (media) {
            media.muted = requestedMuted;
        });
        if (!revealScheduled) {
            revealScheduled = true;
            window.setTimeout(function () {
                removePublisherBranding();
                document.body.classList.add('linchpin-tour-ready');
            }, 2500);
        }
        report(root);
        return true;
    }

    window.addEventListener('message', function (event) {
        if (event.source !== window.parent || !event.data || event.data.type !== 'linchpin-tour-audio') return;
        requestedMuted = Boolean(event.data.muted);
        applyAudioState();
    });

    document.addEventListener('contextmenu', function (event) {
        event.preventDefault();
        event.stopImmediatePropagation();
    }, true);

    window.addEventListener('load', function () {
        removePublisherBranding();
        new MutationObserver(removePublisherBranding).observe(document.body, {childList: true, subtree: true, characterData: true});
        var attempts = 0;
        var timer = window.setInterval(function () {
            attempts += 1;
            if (applyAudioState() || attempts >= 120) window.clearInterval(timer);
        }, 250);
    });
}());
