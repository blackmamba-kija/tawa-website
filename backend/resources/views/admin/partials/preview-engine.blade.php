<script>
// ============================================================
// TAWA CMS — Shared Live Preview Engine
// Mirrors the frontend AutoLayoutContent component exactly:
//   - Text blocks → glassmorphism card
//   - Numbered "1. Title: Desc" → 3-col grid of activity cards
// ============================================================

function buildPreview(html) {
    const plain = (html || '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ');

    const lines = plain.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    const elements = [];
    let textLines = [];
    let cards = [];

    lines.forEach(line => {
        const match = line.match(/^(\d+)\.\s*([^:]+):\s*(.*)/);
        if (match) {
            if (textLines.length) {
                elements.push({ type: 'text', lines: [...textLines] });
                textLines = [];
            }
            cards.push({ num: match[1], title: match[2].trim(), desc: match[3].trim() });
        } else {
            if (cards.length) {
                elements.push({ type: 'grid', cards: [...cards] });
                cards = [];
            }
            textLines.push(line);
        }
    });
    if (textLines.length) elements.push({ type: 'text', lines: textLines });
    if (cards.length)     elements.push({ type: 'grid', cards });

    if (!elements.length) return '';

    return elements.map((el, idx) => {

        /* ── Text / intro block ── */
        if (el.type === 'text') {
            const inner = el.lines.map(line => {
                // ALL CAPS short line → big section heading
                if (line.length > 0 && line.length < 70 && !line.includes('.') && line === line.toUpperCase())
                    return `<h2 style="font-size:1.25rem;font-weight:900;text-transform:uppercase;letter-spacing:.05em;color:#fff;text-align:center;margin:0">${line}</h2>`;
                // Short mixed case → gold sub-heading
                if (line.length > 0 && line.length < 70 && !line.includes('.'))
                    return `<h3 style="font-size:1rem;font-weight:900;text-transform:uppercase;letter-spacing:.04em;color:#c9a84c;margin:0">${line}</h3>`;
                // Regular paragraph
                return `<p style="font-size:.9rem;color:rgba(255,255,255,.65);line-height:1.75;margin:0">${line}</p>`;
            }).join('');

            return `
            <div style="margin-bottom:1.5rem">
                <div style="display:flex;align-items:center;gap:.5rem;margin-bottom:.5rem">
                    <span style="font-size:.6rem;font-weight:900;text-transform:uppercase;letter-spacing:.2em;color:rgba(255,255,255,.2);background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);padding:.2rem .6rem;border-radius:999px">
                        📋 Description Block ${idx + 1}
                    </span>
                </div>
                <div style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);border-left:3px solid rgba(201,168,76,.3);border-radius:1.5rem;padding:1.5rem 1.75rem;display:flex;flex-direction:column;gap:.75rem;position:relative;overflow:hidden">
                    <div style="position:absolute;top:-2rem;left:-2rem;width:6rem;height:6rem;background:rgba(201,168,76,.04);border-radius:50%;filter:blur(2rem);pointer-events:none"></div>
                    <div style="position:relative;z-index:1;display:flex;flex-direction:column;gap:.6rem">${inner}</div>
                </div>
            </div>`;
        }

        /* ── Numbered card grid ── */
        if (el.type === 'grid') {
            const cardHtml = el.cards.map(c => `
                <div style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);border-radius:1.5rem;padding:1.25rem;display:flex;flex-direction:column;gap:.75rem;transition:border-color .2s"
                     onmouseover="this.style.borderColor='rgba(201,168,76,.4)'" onmouseout="this.style.borderColor='rgba(255,255,255,.08)'">
                    <div style="display:flex;align-items:center;gap:.75rem">
                        <div style="width:2.5rem;height:2.5rem;flex-shrink:0;border-radius:.75rem;background:rgba(201,168,76,.1);display:flex;align-items:center;justify-content:center;color:#c9a84c;font-weight:900;font-size:1rem">
                            ${c.num}
                        </div>
                        <h4 style="font-weight:900;text-transform:uppercase;letter-spacing:.04em;color:#fff;margin:0;font-size:.8rem;line-height:1.2">${c.title}</h4>
                    </div>
                    <p style="font-size:.78rem;color:rgba(255,255,255,.5);line-height:1.65;margin:0;padding-left:3.25rem">${c.desc}</p>
                </div>`).join('');

            return `
            <div style="margin-bottom:1.5rem">
                <div style="display:flex;align-items:center;gap:.5rem;margin-bottom:.5rem">
                    <span style="font-size:.6rem;font-weight:900;text-transform:uppercase;letter-spacing:.2em;color:rgba(201,168,76,.7);background:rgba(201,168,76,.06);border:1px solid rgba(201,168,76,.2);padding:.2rem .6rem;border-radius:999px">
                        🟡 Card Grid — ${el.cards.length} item${el.cards.length !== 1 ? 's' : ''}
                    </span>
                </div>
                <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:.75rem">${cardHtml}</div>
            </div>`;
        }

        return '';
    }).join('');
}

// ── Wire up all inputs ──
(function () {
    const textarea    = document.getElementById('liveContent');
    const titleInput  = document.getElementById('liveTitle');
    const imageInput  = document.getElementById('imageInput');
    const previewDiv  = document.getElementById('livePreview');
    const previewTitle = document.getElementById('previewTitle');
    const previewHero  = document.getElementById('previewHero');
    const imagePlaceholder = document.getElementById('imagePlaceholder');
    const imagePreview = document.getElementById('imagePreview');

    function updatePreview() {
        let content = '';
        if (window.tinymce && tinymce.get('liveContent')) {
            content = tinymce.get('liveContent').getContent();
        } else if (textarea) {
            content = textarea.value;
        }

        const html = buildPreview(content);
        if (previewDiv) {
            previewDiv.innerHTML = html || '<div style="text-align:center;padding:2.5rem 0;color:rgba(255,255,255,.2);font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.15em">Start typing content to see the frontend layout →</div>';
        }
        if (previewTitle && titleInput) {
            previewTitle.textContent  = titleInput.value || 'Your title will appear here...';
            previewTitle.style.color  = titleInput.value ? '#fff' : 'rgba(255,255,255,.3)';
            previewTitle.style.fontStyle = titleInput.value ? 'normal' : 'italic';
        }
    }

    if (textarea)   textarea.addEventListener('input', updatePreview);
    if (titleInput) titleInput.addEventListener('input', updatePreview);

    // TinyMCE Integration for Live Preview
    document.addEventListener('focusin', function(e) {
        if (window.tinymce) {
            const editor = tinymce.get('liveContent');
            if (editor && !editor._hasPreviewBound) {
                editor.on('KeyUp Change input', updatePreview);
                editor._hasPreviewBound = true;
            }
        }
    });

    // Check periodically for TinyMCE init (since it might load after this script)
    const checkTiny = setInterval(() => {
        if (window.tinymce && tinymce.get('liveContent')) {
            updatePreview();
            tinymce.get('liveContent').on('KeyUp Change input', updatePreview);
            clearInterval(checkTiny);
        }
    }, 500);
    setTimeout(() => clearInterval(checkTiny), 10000); // Stop after 10s

    if (imageInput) {
        imageInput.addEventListener('change', function () {
            if (this.files && this.files[0]) {
                const reader = new FileReader();
                reader.onload = e => {
                    if (previewHero)  { previewHero.src = e.target.result; previewHero.classList.remove('hidden'); }
                    if (imagePreview) { imagePreview.src = e.target.result; imagePreview.classList.remove('hidden'); }
                    if (imagePlaceholder) imagePlaceholder.classList.add('hidden');
                };
                reader.readAsDataURL(this.files[0]);
            }
        });
    }

    // Initial render
    updatePreview();
})();
</script>
