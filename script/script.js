document.addEventListener('DOMContentLoaded', () => {

    // === Tema claro / oscuro ===
    const toggleThemeBtn = document.getElementById('toggleTheme');
    const htmlEl = document.documentElement;

    // Aplicar tema guardado
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') htmlEl.classList.add('light');

    toggleThemeBtn.addEventListener('click', () => {
        htmlEl.classList.toggle('light');
        const isLight = htmlEl.classList.contains('light');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        toggleThemeBtn.textContent = isLight ? '☀️' : '🌗';
    });

    // Inicializa ícono
    toggleThemeBtn.textContent = htmlEl.classList.contains('light') ? '☀️' : '🌗';

    // === DATOS DE LOS MENÚS ===
    const menuData = {
        Fundamentos: { displayText: "Fundamentos de redes", options: [
            { text: "Conceptos básicos", url:"ConcepBas.html"},
            { text: "Protocolos importantes", url:"ProtocolosImp.html"},
            { text: "Modelo OSI", url: "ModeloOsi.html" }
        ]},
        IP: { displayText: "Direccionamiento IP", options: [
            { text: "IPv4 e IPv6", url: "IPv46.html"}, 
            { text: "Calculadora IP", url: "calculadoraIP.html"}, 
            { text: "VLANs", url: "VLANs.html"}, 
            { text: "Rutas estáticas", url: "RutasEsta.html"}, 
            { text: "Tablas de enrutamiento", url: "TablasEnru.html"}
        ]},
        Equipos: { displayText: "Configuracion de equipos", options: [
            { text: "Huawei", url: "Huawei.html" },
            { text: "Huawei Grafico", url: "HuaweiGrafico.html" },
            { text: "Cisco", url: "Cisco.html" },
            { text: "Mikrotik", url: "" },
            { text: "HPE Office", url: "" },
            { text: "Allied Telesis", url: "" }
        ]},
        Firewalls: { displayText: "Seguridad de red", options: [
            { text: "Firewall", url: "Firewall.html" }, 
            { text: "ACL (Access Control List)", url: "ACL.html" },
            { text: "VPN", url: "VPN.html" }, 
            { text: "Segmentación de red", url: "Segmentacion.html" },
            { text: "Proteccion contra ataques básicos", url: "Proteccion.html" },
            { text: "NAT", url: "NAT.html" },
            { text: "DHCP", url: "DHCP.html" },
            { text: "DNS", url: "DNS.html" }
        ]},
        OS: { displayText: "Sistemas Operativos", options: [
            { text: "Linux", url: "Linux.html" }, 
            { text: "Windows", url: "Windows.html" } 
        ]},
        Diag: { displayText: "Diagnostico de red", options: [
            { text: "ping", url: "Ping.html" }, 
            { text: "tracert / traceroute", url: "Tracert.html" },
            { text: "ipconfig / ifconfig", url: "IPConfig.html" },
            { text: "netstat", url: "Netstat.html" },
            { text: "nslookup", url: "Nslookup.html" },
            { text: "tcpdump", url: "Tcpdump.html" },
            { text: "Wireshark", url: "Wireshark.html" }
        ]},
        Virtual: { displayText: "Virtualización y redes modernas", options: [
            { text: "VMware", url: "VMWare.html" }, 
            { text: "Hyper-V", url: "Hyper-V.html" },
            { text: "Docker", url: "Docker.html" }, 
            { text: "Redes Virtuales", url: "RedesVirtuales.html" },         
        ]},
    };

    // === Menú principal ===
    const categoryButton = document.getElementById('boton-categoria');
    const categoryMenu = document.getElementById('menu-categoria');
    const optionsButton = document.getElementById('boton-opciones');
    const optionsMenu = document.getElementById('menu-opciones');
    const resultContainer = document.getElementById('resultado-contenedor');

    let selectedCategoryKey = null;
    let selectedOptionUrl = null;

    function updateActionButton() {
        resultContainer.innerHTML = '';
        if (selectedOptionUrl) {
            const actionButton = document.createElement('button');
            actionButton.textContent = `Ver Manual de ${optionsButton.querySelector('span').textContent}`;
            actionButton.className = 'action-button';
            actionButton.addEventListener('click', () => {
                actionButton.disabled = true;
                actionButton.textContent = "Cargando...";
                window.location.href = "/culen.networking/html/" + selectedOptionUrl;
            });
            resultContainer.appendChild(actionButton);
        }
    }

    function populateCategoryMenu() {
        categoryMenu.innerHTML = '';
        for (const key in menuData) {
            const option = document.createElement('a');
            option.href = '#';
            option.textContent = menuData[key].displayText;
            option.dataset.key = key;
            option.addEventListener('click', (e) => {
                e.preventDefault();
                categoryButton.querySelector('span').textContent = menuData[key].displayText;
                selectedCategoryKey = key;
                selectedOptionUrl = null;
                populateOptionsMenu(key);
                updateActionButton();
                categoryMenu.classList.remove('show');
                categoryButton.classList.remove('open');
            });
            categoryMenu.appendChild(option);
        }
    }

    function populateOptionsMenu(categoryKey) {
        const items = menuData[categoryKey].options;
        optionsMenu.innerHTML = '';
        optionsButton.querySelector('span').textContent = 'Seleccione un modelo';
        if (items.length > 0) {
            optionsButton.disabled = false;
            items.forEach(item => {
                const option = document.createElement('a');
                option.href = '#';
                option.textContent = item.text;
                if (!item.url) option.classList.add('disabled-option');
                option.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (!item.url) return;
                    optionsButton.querySelector('span').textContent = item.text;
                    selectedOptionUrl = item.url;
                    updateActionButton();
                    optionsMenu.classList.remove('show');
                    optionsButton.classList.remove('open');
                });
                optionsMenu.appendChild(option);
            });
        } else {
            optionsButton.disabled = true;
        }
    }

    function toggleDropdown(button, menu) {
        menu.classList.toggle('show');
        button.classList.toggle('open');
    }

    categoryButton.addEventListener('click', () => {
        toggleDropdown(categoryButton, categoryMenu);
        optionsMenu.classList.remove('show');
        optionsButton.classList.remove('open');
    });

    optionsButton.addEventListener('click', () => {
        if (!optionsButton.disabled) {
            toggleDropdown(optionsButton, optionsMenu);
            categoryMenu.classList.remove('show');
            categoryButton.classList.remove('open');
        }
    });

    window.addEventListener('click', (e) => {
        if (!e.target.closest('.desplegable-principal') && !e.target.closest('.desplegable-secundario')) {
            categoryMenu.classList.remove('show');
            optionsMenu.classList.remove('show');
            categoryButton.classList.remove('open');
            optionsButton.classList.remove('open');
        }
    });

    populateCategoryMenu();
    optionsButton.disabled = true;
});
