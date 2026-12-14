
export function loadHeader() {
    const headerHTML = `
        <header class="site-header">
            <nav class="site-nav" aria-label="Main navigation">

                <a href="/" class="site-logo" aria-label="Teresa Molina home">
                    <img
                        src="/assets/art/branding/Studio-WM.png"
                        alt="Teresa Molina emblem"
                    >
                </a>

                <button
                    class="nav-toggle"
                    type="button"
                    aria-expanded="false"
                    aria-controls="primary-navigation"
                    aria-label="Open navigation"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <ul class="nav-links" id="primary-navigation">

                    <li>
                        <a href="/" aria-current="page">Home</a>
                    </li>

                    <li>
                        <a href="/art-studio/">Art Studio</a>
                    </li>

                    <li>
                        <a href="/education/">Education</a>
                    </li>

                    <li>
                        <a href="/experience/">Experience</a>
                    </li>

                    <li>
                        <a href="/high-school/">High School</a>
                    </li>

                    <li>
                        <a
                            href="https://sites.google.com/view/grad-school-teresa/home"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Graduate Studies
                            <span aria-hidden="true">↗</span>
                        </a>
                    </li>

                </ul>
            </nav>
        </header>
    `;

    document.body.insertAdjacentHTML('afterbegin', headerHTML);

    // Mobile navigation toggle
    const toggle = document.querySelector('.nav-toggle');
    const navigation = document.querySelector('#primary-navigation');

    if (toggle && navigation) {
        toggle.addEventListener('click', () => {

            const isOpen =
                toggle.getAttribute('aria-expanded') === 'true';

            toggle.setAttribute(
                'aria-expanded',
                String(!isOpen)
            );

            toggle.setAttribute(
                'aria-label',
                isOpen ? 'Open navigation' : 'Close navigation'
            );

            navigation.classList.toggle('is-open', !isOpen);
        });
    }
}
