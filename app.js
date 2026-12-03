import register, { bindregister } from "./register.js"
import login, { bindlogin } from "./login.js"
import home, { bindHome } from "./home.js"

const root = document.querySelector('#root')
const body = document.body

const stars = []

function createStars(nos){
    for(let i = 0; i < nos; i++){
        const div = document.createElement("div")
        div.setAttribute("class","star")
        const x = Math.ceil(Math.random() * window.innerWidth)
        const y = Math.ceil(Math.random() * window.innerHeight) 
        div.style.left = `${x}px`
        div.style.top = `${y}px`
        
        const delay = Math.random() * 3
        div.style.animationDelay = `${delay}s`
        
        body.append(div)
    }
}

createStars(90)

let obj = {
    "register": register,
    "login": login,
    "home": home
}

function navigate() {
    let hash = location.hash.slice(1)
    
    if (hash && obj[hash]) {
        root.innerHTML = obj[hash]()
        
        if (hash === 'register') {
            bindregister()
        } else if (hash === 'login') {
            bindlogin()
        } else if (hash === 'home') {
            bindHome()
        }
    } else {
        root.innerHTML = `
        <section class="home-section" aria-label="NASA Space Explorer welcome">
            <nav class="site-nav" aria-label="Main navigation">
                <a class="brand" href="#" aria-label="NASA Space Explorer home"><img src="./WhatsApp Image 2026-01-08 at 14.53.19_bbd84f21.jpg" alt="NASA Space Explorer"></a>
            </nav>
            <section class="hero"><p class="eyebrow">Explore the universe</p><h1>NASA Space Explorer</h1><p>Search the NASA Image and Video Library and discover the stories behind the stars.</p><div class="hero-actions"><a class="cta" href="#register">Create account</a><a class="text-link" href="#login">Already registered? Log in</a></div></section>
        </section>`
        
        
        bindAnchors()
    }
}

function bindAnchors() {
    const anchors = document.querySelectorAll('a[href^="#"]')
    anchors.forEach((a) => {
        a.addEventListener('click', (e) => {
            e.preventDefault()
            const hash = e.currentTarget.getAttribute('href')
            if (hash === '#') { location.hash = ''; navigate(); return }
            location.hash = hash
        })
    })
}

window.addEventListener('hashchange', navigate)
navigate()
bindAnchors()
