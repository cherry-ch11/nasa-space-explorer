const home = () => `
    <div class="home-container">
        <div>
            <form>
                <label class="sr-only" for="nasa-query">Search the NASA library</label>
                <input id="nasa-query" class="search-param" type="search" name="q" placeholder="Search NASA images and videos..." required>
                <button type="submit" aria-label="Search">
                    <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                </button>
            </form>
        </div>
        <div class="display-images" aria-live="polite" aria-label="Search results"></div>
    </div>`;

export const bindHome = () => {
    const input = document.querySelector('.search-param');
    const form = document.querySelector('.home-container form');
    const results = document.querySelector('.display-images');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!input.reportValidity()) return;

        results.setAttribute('aria-busy', 'true');
        results.replaceChildren(createStatus('Searching NASA library...'));

        try {
            const response = await fetch(`https://images-api.nasa.gov/search?q=${encodeURIComponent(input.value.trim())}&media_type=image,video`);
            if (!response.ok) throw new Error('NASA search failed');

            const data = await response.json();
            const items = data?.collection?.items ?? [];
            const fragment = document.createDocumentFragment();

            for (const item of items) {
                const imageUrl = item?.links?.[0]?.href;
                if (!imageUrl) continue;

                const card = document.createElement('div');
                card.className = 'result-card';

                const image = document.createElement('img');
                image.src = imageUrl;
                image.alt = 'NASA library result';
                image.loading = 'lazy';

                const description = document.createElement('h3');
                description.textContent = item?.data?.[0]?.description || item?.data?.[0]?.title || 'NASA library result';

                card.append(image, description);
                fragment.append(card);
            }

            if (fragment.childNodes.length) results.replaceChildren(fragment);
            else results.replaceChildren(createStatus('No results found. Try another search.'));
        } catch {
            const errorMessage = createStatus('NASA search is unavailable. Please try again.');
            errorMessage.setAttribute('role', 'alert');
            results.replaceChildren(errorMessage);
        } finally {
            results.removeAttribute('aria-busy');
        }
    });
};

function createStatus(text) {
    const status = document.createElement('p');
    status.className = 'search-status';
    status.textContent = text;
    return status;
}

export default home;
