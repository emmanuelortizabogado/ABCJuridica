// Datos de la aplicación
const appData = {
    categorias_juridicas: [
        {
            nombre: "Derecho Penal",
            icon: "⚖️", 
            descripcion: "Normas que regulan delitos y sanciones"
        },
        {
            nombre: "Derecho Civil", 
            icon: "🏛️",
            descripcion: "Relaciones entre particulares y derechos personales"
        },
        {
            nombre: "Derecho Laboral",
            icon: "💼", 
            descripcion: "Normativa sobre trabajo y relaciones laborales"
        },
        {
            nombre: "Derecho Administrativo",
            icon: "🏢",
            descripcion: "Funcionamiento de la administración pública"
        },
        {
            nombre: "Derecho Constitucional",
            icon: "📜",
            descripcion: "Estructura del Estado y derechos fundamentales"
        },
        {
            nombre: "Derecho Comercial", 
            icon: "💰",
            descripcion: "Actividades comerciales y empresariales"
        }
    ],
    definiciones_ejemplo: [
        {
            termino: "Jurisprudencia",
            definicion: "Conjunto de decisiones judiciales que sirven como precedente",
            categoria: "General"
        },
        {
            termino: "Comodato", 
            definicion: "Contrato por el cual se entrega un bien para su uso gratuito",
            categoria: "Civil"
        },
        {
            termino: "Habeas Corpus",
            definicion: "Derecho que protege la libertad individual contra arrestos arbitrarios", 
            categoria: "Constitucional"
        },
        {
            termino: "Prescripción",
            definicion: "Extinción de derechos por el transcurso del tiempo",
            categoria: "Civil"
        }
    ],
    lo_mas_buscado: [
        "Comodato",
        "Prescripción adquisitiva", 
        "Habeas Corpus",
        "Contrato de trabajo",
        "Sucesión intestada",
        "Acción de tutela"
    ]
};

// Estado de la aplicación
let appState = {
    currentTheme: 'light',
    fontSize: 14,
    activeTab: 'inicio',
    sidebarOpen: false,
    settingsOpen: false
};

// Función principal de inicialización
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Iniciando ABC Jurídica...');
    
    initializeApp();
    setupEventListeners();
    loadUserPreferences();
    animateOnLoad();
    
    console.log('✅ ABC Jurídica iniciada correctamente');
});

// Inicializar aplicación
function initializeApp() {
    // Aplicar tema inicial
    applyTheme(appState.currentTheme);
    
    // Configurar tamaño de fuente inicial
    applyFontSize(appState.fontSize);
    
    // Configurar tab activo inicial
    showTab(appState.activeTab);
}

// Configurar todos los event listeners
function setupEventListeners() {
    console.log('🎯 Configurando event listeners...');
    
    // Menu toggle
    const menuToggle = document.getElementById('menuToggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', function(e) {
            e.preventDefault();
            toggleSidebar();
        });
        console.log('✅ Menu toggle configurado');
    }
    
    // Settings toggle
    const settingsBtn = document.getElementById('settingsBtn');
    if (settingsBtn) {
        settingsBtn.addEventListener('click', function(e) {
            e.preventDefault();
            toggleSettings();
        });
        console.log('✅ Settings button configurado');
    }
    
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('change', function() {
            const newTheme = this.checked ? 'dark' : 'light';
            appState.currentTheme = newTheme;
            applyTheme(newTheme);
            saveUserPreferences();
        });
        console.log('✅ Theme toggle configurado');
    }
    
    // Font size slider
    const fontSizeSlider = document.getElementById('fontSizeSlider');
    if (fontSizeSlider) {
        fontSizeSlider.addEventListener('input', function() {
            const fontSize = parseInt(this.value);
            appState.fontSize = fontSize;
            applyFontSize(fontSize);
            saveUserPreferences();
        });
        console.log('✅ Font size slider configurado');
    }
    
    // Tab navigation
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const tabName = this.getAttribute('data-tab');
            if (tabName) {
                showTab(tabName);
                appState.activeTab = tabName;
                animateButton(this);
            }
        });
    });
    console.log(`✅ ${tabBtns.length} tabs configurados`);
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            handleSearch(this.value);
        });
        
        searchInput.addEventListener('focus', function() {
            if (this.value.length >= 2) {
                showSearchSuggestions(this.value);
            }
        });
        console.log('✅ Search input configurado');
    }
    
    // Popular cards
    const popularCards = document.querySelectorAll('.popular-card');
    popularCards.forEach(function(card) {
        card.addEventListener('click', function() {
            const term = this.textContent.trim();
            handlePopularCardClick(term);
            animateButton(this);
        });
    });
    console.log(`✅ ${popularCards.length} popular cards configurados`);
    
    // Suggested cards
    const suggestedCards = document.querySelectorAll('.suggested-card');
    suggestedCards.forEach(function(card) {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            handleSuggestedCardClick(title);
            animateButton(this);
        });
    });
    console.log(`✅ ${suggestedCards.length} suggested cards configurados`);
    
    // Category items
    const categoryItems = document.querySelectorAll('.category-item');
    categoryItems.forEach(function(item) {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const categoryName = this.querySelector('.category-name').textContent;
            handleCategoryClick(categoryName);
            animateButton(this);
        });
    });
    console.log(`✅ ${categoryItems.length} category items configurados`);
    
    // Question form
    const questionForm = document.getElementById('questionForm');
    if (questionForm) {
        questionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleQuestionSubmit(this);
        });
        console.log('✅ Question form configurado');
    }
    
    // Hero search
    const heroSearchBtn = document.querySelector('.hero-search-btn');
    const heroSearchInput = document.querySelector('.hero-search-input');
    
    if (heroSearchBtn) {
        heroSearchBtn.addEventListener('click', function() {
            const query = heroSearchInput ? heroSearchInput.value.trim() : '';
            if (query) {
                handleHeroSearch(query);
                animateButton(this);
            }
        });
    }
    
    if (heroSearchInput) {
        heroSearchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = this.value.trim();
                if (query) {
                    handleHeroSearch(query);
                }
            }
        });
    }
    
    // Outside clicks
    document.addEventListener('click', handleOutsideClick);
    
    // Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (appState.sidebarOpen) toggleSidebar();
            if (appState.settingsOpen) toggleSettings();
        }
    });
    
    console.log('🎯 Todos los event listeners configurados correctamente');
}

// Toggle sidebar
function toggleSidebar() {
    console.log('🔄 Toggle sidebar:', !appState.sidebarOpen);
    
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) {
        console.error('❌ Sidebar no encontrado');
        return;
    }
    
    appState.sidebarOpen = !appState.sidebarOpen;
    
    if (appState.sidebarOpen) {
        sidebar.classList.remove('hidden');
        sidebar.classList.add('visible');
        
        // Cerrar settings si está abierto
        if (appState.settingsOpen) {
            toggleSettings();
        }
    } else {
        sidebar.classList.add('hidden');
        sidebar.classList.remove('visible');
    }
}

// Toggle settings panel
function toggleSettings() {
    console.log('⚙️ Toggle settings:', !appState.settingsOpen);
    
    const settingsPanel = document.getElementById('settingsPanel');
    if (!settingsPanel) {
        console.error('❌ Settings panel no encontrado');
        return;
    }
    
    appState.settingsOpen = !appState.settingsOpen;
    
    if (appState.settingsOpen) {
        settingsPanel.classList.remove('hidden');
        settingsPanel.classList.add('visible');
        
        // Cerrar sidebar si está abierto
        if (appState.sidebarOpen) {
            toggleSidebar();
        }
    } else {
        settingsPanel.classList.add('hidden');
        settingsPanel.classList.remove('visible');
    }
}

// Aplicar tema
function applyTheme(theme) {
    console.log('🎨 Aplicando tema:', theme);
    
    document.documentElement.setAttribute('data-theme', theme);
    
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.checked = theme === 'dark';
    }
    
    // Transición suave
    document.body.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 300);
}

// Aplicar tamaño de fuente
function applyFontSize(size) {
    console.log('📝 Aplicando tamaño de fuente:', size + 'px');
    
    document.documentElement.style.setProperty('--font-size-user', `${size}px`);
    
    const fontSizeValue = document.getElementById('fontSizeValue');
    if (fontSizeValue) {
        fontSizeValue.textContent = `${size}pt`;
    }
    
    const fontSizeSlider = document.getElementById('fontSizeSlider');
    if (fontSizeSlider) {
        fontSizeSlider.value = size;
    }
}

// Mostrar pestaña
function showTab(tabName) {
    console.log('📑 Mostrando tab:', tabName);
    
    // Actualizar botones
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(function(btn) {
        btn.classList.remove('active');
        if (btn.getAttribute('data-tab') === tabName) {
            btn.classList.add('active');
        }
    });
    
    // Actualizar contenido
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(function(content) {
        content.classList.remove('active');
        if (content.id === tabName) {
            content.classList.add('active');
        }
    });
}

// Manejar búsqueda
function handleSearch(query) {
    const searchSuggestions = document.getElementById('searchSuggestions');
    if (!searchSuggestions) return;
    
    query = query.toLowerCase().trim();
    
    if (query.length === 0) {
        searchSuggestions.classList.add('hidden');
        return;
    }
    
    if (query.length >= 2) {
        showSearchSuggestions(query);
    }
}

// Mostrar sugerencias de búsqueda
function showSearchSuggestions(query) {
    const searchSuggestions = document.getElementById('searchSuggestions');
    if (!searchSuggestions) return;
    
    const suggestions = [];
    
    // Buscar en definiciones
    appData.definiciones_ejemplo.forEach(function(def) {
        if (def.termino.toLowerCase().includes(query) || 
            def.definicion.toLowerCase().includes(query)) {
            suggestions.push({
                type: 'definition',
                title: def.termino,
                subtitle: `${def.categoria} - Definición`
            });
        }
    });
    
    // Buscar en términos populares
    appData.lo_mas_buscado.forEach(function(term) {
        if (term.toLowerCase().includes(query)) {
            suggestions.push({
                type: 'popular',
                title: term,
                subtitle: 'Término popular'
            });
        }
    });
    
    if (suggestions.length === 0) {
        searchSuggestions.classList.add('hidden');
        return;
    }
    
    const html = suggestions.slice(0, 5).map(function(suggestion) {
        return `
            <div class="suggestion-item" onclick="selectSuggestion('${suggestion.title}')">
                <div style="font-weight: 500; color: var(--color-text);">${suggestion.title}</div>
                <div style="font-size: 0.9rem; color: var(--color-text-secondary);">${suggestion.subtitle}</div>
            </div>
        `;
    }).join('');
    
    searchSuggestions.innerHTML = html;
    searchSuggestions.classList.remove('hidden');
}

// Seleccionar sugerencia
function selectSuggestion(term) {
    console.log('🔍 Seleccionando sugerencia:', term);
    
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = term;
    }
    
    const searchSuggestions = document.getElementById('searchSuggestions');
    if (searchSuggestions) {
        searchSuggestions.classList.add('hidden');
    }
    
    // Buscar y mostrar definición
    const definition = appData.definiciones_ejemplo.find(function(def) {
        return def.termino.toLowerCase() === term.toLowerCase();
    });
    
    if (definition) {
        showNotification(`📚 ${definition.termino}`, definition.definicion);
    } else {
        showNotification(`🔍 ${term}`, 'Buscando información sobre este término...');
    }
}

// Manejar click en card popular
function handlePopularCardClick(term) {
    console.log('🎯 Click en card popular:', term);
    
    const definition = appData.definiciones_ejemplo.find(function(def) {
        return def.termino.toLowerCase() === term.toLowerCase();
    });
    
    if (definition) {
        showNotification(`📚 ${definition.termino}`, definition.definicion);
    } else {
        showNotification(`🔍 ${term}`, 'Término muy buscado en ABC Jurídica');
    }
}

// Manejar click en card sugerido
function handleSuggestedCardClick(title) {
    console.log('💡 Click en card sugerido:', title);
    showNotification(`📖 ${title}`, 'Contenido recomendado para ti');
}

// Manejar click en categoría
function handleCategoryClick(categoryName) {
    console.log('📂 Click en categoría:', categoryName);
    
    const category = appData.categorias_juridicas.find(function(cat) {
        return cat.nombre === categoryName;
    });
    
    if (category) {
        showNotification(`${category.icon} ${category.nombre}`, category.descripcion);
    }
    
    // Cerrar sidebar en móvil
    if (window.innerWidth <= 768 && appState.sidebarOpen) {
        toggleSidebar();
    }
}

// Manejar búsqueda del hero
function handleHeroSearch(query) {
    console.log('🔍 Hero search:', query);
    showNotification('🔍 Búsqueda', `Buscando: "${query}"`);
    
    // Simular búsqueda
    setTimeout(function() {
        handleSearch(query.toLowerCase());
    }, 500);
}

// Manejar envío de pregunta
function handleQuestionSubmit(form) {
    const inputs = form.querySelectorAll('input, textarea');
    const title = inputs[0] ? inputs[0].value.trim() : '';
    const content = inputs[1] ? inputs[1].value.trim() : '';
    
    if (title && content) {
        showNotification('✅ Pregunta enviada', 'Tu consulta ha sido publicada correctamente');
        
        // Agregar pregunta a la lista
        addQuestionToList(title, content);
        
        // Limpiar formulario
        form.reset();
    } else {
        showNotification('⚠️ Campos requeridos', 'Por favor completa todos los campos');
    }
}

// Agregar pregunta a la lista
function addQuestionToList(title, content) {
    const questionsList = document.querySelector('.questions-list');
    if (!questionsList) return;
    
    const questionItem = document.createElement('div');
    questionItem.className = 'question-item';
    questionItem.innerHTML = `
        <h4>${title}</h4>
        <p>${content}</p>
        <div class="question-meta">
            <span>Hace unos momentos</span>
            <button class="comment-btn">💬 0 respuestas</button>
        </div>
    `;
    
    questionsList.insertBefore(questionItem, questionsList.firstChild);
    
    // Animación
    questionItem.style.opacity = '0';
    questionItem.style.transform = 'translateY(20px)';
    
    setTimeout(function() {
        questionItem.style.transition = 'all 0.4s ease';
        questionItem.style.opacity = '1';
        questionItem.style.transform = 'translateY(0)';
    }, 100);
}

// Mostrar notificación
function showNotification(title, message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: 12px;
        padding: 1rem;
        max-width: 300px;
        box-shadow: var(--shadow-elegant);
        z-index: 10000;
        backdrop-filter: blur(20px);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    notification.innerHTML = `
        <h4 style="margin: 0 0 0.5rem 0; color: var(--color-text);">${title}</h4>
        <p style="margin: 0; color: var(--color-text-secondary); font-size: 0.9rem; line-height: 1.4;">${message}</p>
    `;
    
    document.body.appendChild(notification);
    
    // Animación de entrada
    setTimeout(function() {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover después de 4 segundos
    setTimeout(function() {
        notification.style.transform = 'translateX(100%)';
        setTimeout(function() {
            notification.remove();
        }, 300);
    }, 4000);
}

// Animación de botón
function animateButton(button) {
    if (!button) return;
    
    button.style.transition = 'transform 0.15s ease';
    button.style.transform = 'scale(0.95)';
    
    setTimeout(function() {
        button.style.transform = 'scale(1)';
    }, 150);
}

// Manejar clicks fuera de los paneles
function handleOutsideClick(event) {
    const sidebar = document.getElementById('sidebar');
    const settingsPanel = document.getElementById('settingsPanel');
    const searchSuggestions = document.getElementById('searchSuggestions');
    const menuToggle = document.getElementById('menuToggle');
    const settingsBtn = document.getElementById('settingsBtn');
    const searchInput = document.getElementById('searchInput');
    
    // Cerrar sidebar si click fuera
    if (appState.sidebarOpen && sidebar && !sidebar.contains(event.target) && 
        !menuToggle?.contains(event.target)) {
        toggleSidebar();
    }
    
    // Cerrar settings si click fuera
    if (appState.settingsOpen && settingsPanel && !settingsPanel.contains(event.target) && 
        !settingsBtn?.contains(event.target)) {
        toggleSettings();
    }
    
    // Cerrar search suggestions si click fuera
    if (searchSuggestions && !searchSuggestions.contains(event.target) && 
        !searchInput?.contains(event.target)) {
        searchSuggestions.classList.add('hidden');
    }
}

// Cargar preferencias del usuario
function loadUserPreferences() {
    try {
        const savedTheme = localStorage.getItem('abcJuridica_theme') || 'light';
        const savedFontSize = parseInt(localStorage.getItem('abcJuridica_fontSize')) || 14;
        
        appState.currentTheme = savedTheme;
        appState.fontSize = savedFontSize;
        
        applyTheme(savedTheme);
        applyFontSize(savedFontSize);
        
        console.log('💾 Preferencias cargadas:', { theme: savedTheme, fontSize: savedFontSize });
    } catch (error) {
        console.warn('⚠️ No se pudieron cargar las preferencias:', error);
    }
}

// Guardar preferencias del usuario
function saveUserPreferences() {
    try {
        localStorage.setItem('abcJuridica_theme', appState.currentTheme);
        localStorage.setItem('abcJuridica_fontSize', appState.fontSize.toString());
        console.log('💾 Preferencias guardadas');
    } catch (error) {
        console.warn('⚠️ No se pudieron guardar las preferencias:', error);
    }
}

// Animaciones al cargar
function animateOnLoad() {
    const animatedElements = document.querySelectorAll(
        '.popular-card, .suggested-card, .definition-card, .news-card'
    );
    
    animatedElements.forEach(function(element, index) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        
        setTimeout(function() {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100 + (index * 50));
    });
}

// Responsive handling
window.addEventListener('resize', function() {
    if (window.innerWidth <= 768) {
        if (appState.sidebarOpen) toggleSidebar();
        if (appState.settingsOpen) toggleSettings();
    }
});

console.log('🎉 ABC Jurídica script cargado completamente');