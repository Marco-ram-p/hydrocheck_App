document.addEventListener('DOMContentLoaded', async () => {
    document.querySelector(".filter-group2").style.display = "none";
    document.querySelector(".filter-group3").style.display = "none";
    document.querySelector(".filter-group4").style.display = "none";
    document.querySelector(".filter-group5").style.display = "none";
    document.querySelector(".filter-group6").style.display = "none";
    document.querySelector(".filter-group7").style.display = "none";
    const overlay = document.getElementById("overlay");
    let get_vars = false;
    let procesador_comandos = "";
    // --- MOCK DATA GENERATION ---
    const generateMockData = () => {
        const generatedData = [];
        const places = ["Lugar1", "Lugar2", "Lugar3", "Lugar4", "Lugar5", "Lugar6", "Lugar7", "Lugar8", "Lugar9", "Lugar10"];
        const devices = ["Dispositivo A", "Dispositivo B", "Dispositivo C"];
        const startDate = new Date(2023, 0, 1); // Jan 1, 2023
        const endDate = new Date(2023, 11, 31); // Dec 31, 2023

        const randomDate = (start, end) => new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
        const formatDate = (date) => date.toISOString().split('T')[0];
        const getRandomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];
        const getRandomNumber = (min, max, decimals = 1) => parseFloat((Math.random() * (max - min) + min).toFixed(decimals));

        const variables = {
            "Turbidez": { count: 34, min: 2.5, max: 6.0, dec: 1 },
            "TDS": { count: 34, min: 140, max: 250, dec: 0 },
            "Conductividad": { count: 33, min: 280, max: 500, dec: 0 },
            "pH": { count: 33, min: 6.5, max: 7.5, dec: 1 },
            "Oxígeno": { count: 33, min: 8.0, max: 9.5, dec: 1 },
            "Temperatura": { count: 33, min: 20.0, max: 26.0, dec: 1 }
        };

        for (const [variable, config] of Object.entries(variables)) {
            for (let i = 0; i < config.count; i++) {
                generatedData.push({
                    lugar: getRandomElement(places),
                    dispositivo: getRandomElement(devices),
                    fecha: formatDate(randomDate(startDate, endDate)),
                    valor_medido: getRandomNumber(config.min, config.max, config.dec),
                    variable_medida: variable
                });
            }
        }
        return generatedData;
    };

    let initialMockData = null; // Se inicializa como null para saber si ya se cargó
    const params = new URLSearchParams(window.location.search);
    const tabSeleccionado = params.get("tab");

    async function fetchSheetDataOnce() {
         
        console.log("Pestaña activa:", tabSeleccionado);
      if (initialMockData !== null) {
        console.log("Datos ya cargados. No se vuelve a cargar.");
        return;
      }
    
      const url = "https://script.google.com/macros/s/AKfycby_Q5OudqNbHFjqzAt28dasiJA7lkqVdMQ31wHEi3jG5lzLLiVp0znpG3TC15FQ7brv/exec?read=true&variable=" + tabSeleccionado; // Reemplaza con tu URL real
      console.log(url);
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    
        const rawData = await response.json();
    
        // Convertir al formato deseado
        initialMockData = rawData.map(item => ({
          lugar: item.Lugar,
          dispositivo: item.Dispositivo,
          fecha: formatDate(item.Fecha),
          valor_medido: item.Valor,
          variable_medida: item.Variable
        }));
    
        //console.log("Datos cargados:", initialMockData);
        
      } catch (error) {
        console.error("Error al obtener datos:", error);
      }
    }
    
    // Función para formatear la fecha como "DD/MM/YYYY HH:MM:SS"
function formatDate(fechaOriginal) {
    const fecha = new Date(fechaOriginal);

    const dd = String(fecha.getDate()).padStart(2, '0');
    const mm = String(fecha.getMonth() + 1).padStart(2, '0'); // Enero = 0
    const yyyy = fecha.getFullYear();

    const hh = String(fecha.getHours()).padStart(2, '0');
    const min = String(fecha.getMinutes()).padStart(2, '0');
    const ss = String(fecha.getSeconds()).padStart(2, '0');

    return `${dd}/${mm}/${yyyy} ${hh}:${min}:${ss}`;
}
    //if(initialMockData == null){
        // Ejecutar al cargar la página
    //    window.onload = fetchSheetDataOnce;
    //}
    
    /*
    const initialMockData = [
        // Turbidez (10)
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-01", valor_medido: 3.2, variable_medida: "Turbidez" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-01", valor_medido: 5.1, variable_medida: "Turbidez" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-02", valor_medido: 3.5, variable_medida: "Turbidez" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo B", fecha: "2023-11-03", valor_medido: 4.0, variable_medida: "Turbidez" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo A", fecha: "2023-11-04", valor_medido: 4.8, variable_medida: "Turbidez" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-05", valor_medido: 3.1, variable_medida: "Turbidez" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-06", valor_medido: 5.5, variable_medida: "Turbidez" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo B", fecha: "2023-11-07", valor_medido: 3.9, variable_medida: "Turbidez" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo A", fecha: "2023-11-08", valor_medido: 5.2, variable_medida: "Turbidez" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-09", valor_medido: 3.3, variable_medida: "Turbidez" },
        
        // TDS (10)
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-01", valor_medido: 150, variable_medida: "TDS" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-01", valor_medido: 210, variable_medida: "TDS" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo B", fecha: "2023-11-02", valor_medido: 160, variable_medida: "TDS" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo A", fecha: "2023-11-03", valor_medido: 220, variable_medida: "TDS" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-04", valor_medido: 145, variable_medida: "TDS" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-05", valor_medido: 215, variable_medida: "TDS" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo B", fecha: "2023-11-06", valor_medido: 155, variable_medida: "TDS" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo A", fecha: "2023-11-07", valor_medido: 225, variable_medida: "TDS" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-08", valor_medido: 148, variable_medida: "TDS" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-09", valor_medido: 208, variable_medida: "TDS" },
    
        // Conductividad (10)
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-01", valor_medido: 300, variable_medida: "Conductividad" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-02", valor_medido: 450, variable_medida: "Conductividad" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo B", fecha: "2023-11-03", valor_medido: 320, variable_medida: "Conductividad" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo A", fecha: "2023-11-04", valor_medido: 460, variable_medida: "Conductividad" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-05", valor_medido: 290, variable_medida: "Conductividad" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-06", valor_medido: 440, variable_medida: "Conductividad" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo B", fecha: "2023-11-07", valor_medido: 310, variable_medida: "Conductividad" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo A", fecha: "2023-11-08", valor_medido: 470, variable_medida: "Conductividad" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-09", valor_medido: 295, variable_medida: "Conductividad" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-10", valor_medido: 455, variable_medida: "Conductividad" },
    
        // pH (10)
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-01", valor_medido: 7.1, variable_medida: "pH" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo A", fecha: "2023-11-01", valor_medido: 6.8, variable_medida: "pH" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo B", fecha: "2023-11-03", valor_medido: 7.2, variable_medida: "pH" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-04", valor_medido: 6.9, variable_medida: "pH" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-05", valor_medido: 7.0, variable_medida: "pH" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo A", fecha: "2023-11-06", valor_medido: 6.7, variable_medida: "pH" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo B", fecha: "2023-11-07", valor_medido: 7.3, variable_medida: "pH" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-08", valor_medido: 7.0, variable_medida: "pH" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-09", valor_medido: 7.1, variable_medida: "pH" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo A", fecha: "2023-11-10", valor_medido: 6.8, variable_medida: "pH" },
    
        // Oxígeno (10)
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-02", valor_medido: 8.5, variable_medida: "Oxígeno" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-03", valor_medido: 8.9, variable_medida: "Oxígeno" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo A", fecha: "2023-11-04", valor_medido: 8.4, variable_medida: "Oxígeno" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo B", fecha: "2023-11-05", valor_medido: 9.0, variable_medida: "Oxígeno" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-06", valor_medido: 8.6, variable_medida: "Oxígeno" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-07", valor_medido: 8.8, variable_medida: "Oxígeno" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo A", fecha: "2023-11-08", valor_medido: 8.3, variable_medida: "Oxígeno" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo B", fecha: "2023-11-09", valor_medido: 9.1, variable_medida: "Oxígeno" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-10", valor_medido: 8.5, variable_medida: "Oxígeno" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-11", valor_medido: 8.9, variable_medida: "Oxígeno" },
    
        // Temperatura (10)
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-01", valor_medido: 22.0, variable_medida: "Temperatura" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-03", valor_medido: 24.0, variable_medida: "Temperatura" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo B", fecha: "2023-11-04", valor_medido: 22.5, variable_medida: "Temperatura" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo A", fecha: "2023-11-05", valor_medido: 23.5, variable_medida: "Temperatura" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-06", valor_medido: 21.8, variable_medida: "Temperatura" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-07", valor_medido: 24.2, variable_medida: "Temperatura" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo B", fecha: "2023-11-08", valor_medido: 22.3, variable_medida: "Temperatura" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo A", fecha: "2023-11-09", valor_medido: 23.8, variable_medida: "Temperatura" },
        { lugar: "Lugar 1", dispositivo: "Dispositivo A", fecha: "2023-11-10", valor_medido: 22.1, variable_medida: "Temperatura" },
        { lugar: "Lugar 2", dispositivo: "Dispositivo B", fecha: "2023-11-11", valor_medido: 24.5, variable_medida: "Temperatura" },
    ];
    */
    overlay.style.display = "flex";
    if(tabSeleccionado!="configurar"){
        await fetchSheetDataOnce();
    }else{
        initialMockData = [];
    }
    overlay.style.display = "none";
    // --- COMBINE AND SORT MOCK DATA ---
    let mockData = [...initialMockData]
        .sort((a, b) => new Date(a.fecha) - new Date(b.fecha))
        .map((item, index) => ({ ...item, id: `mock_${index}` }));

    // --- DATA HANDLING & TABLE POPULATION ---
    const variableMap = {
        'turbidez': 'Turbidez',
        'tds': 'TDS',
        'conductividad': 'Conductividad',
        'ph': 'pH',
        'oxigeno': 'Oxígeno',
        'temperatura': 'Temperatura'
    };

    function populateTable(tableBody, data) {
        tableBody.innerHTML = ''; // Clear existing data
        if (data.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="6">No hay datos disponibles para los filtros seleccionados.</td></tr>';
            return;
        }
        data.forEach(item => {
            const row = document.createElement('tr');
            row.setAttribute('data-row-id', item.id);
            row.innerHTML = `
                <td>${item.lugar}</td>
                <td>${item.dispositivo}</td>
                <td>${item.fecha}</td>
                <td>${item.variable_medida}</td>
                <td>${item.valor_medido}</td>
                <td><button class="delete-button" data-id="${item.id}">Eliminar</button></td>
            `;
            tableBody.appendChild(row);
        });
    }

    const PAGE_SIZE = 20;

    
    function renderTableWithPagination(card, page = 1) {
        const filteredData = JSON.parse(card.dataset.filteredData || '[]');
        rawData = filteredData.map(d => ({
            fecha: d.fecha,
            valor: d.valor_medido
          }));
        //console.log(rawData);
        // Actualiza el gráfico
        window.actualizarDatos(rawData);
        //points = toPoints(rawData);
        //console.log(filteredData);
        const totalItems = filteredData.length;
        const totalPages = Math.ceil(totalItems / PAGE_SIZE);
        const tableBody = card.querySelector('.table-content tbody');
        const paginationContainer = card.querySelector('.pagination-container');
        const tabId = card.id;

        // Ensure page is within valid range
        page = Math.max(1, Math.min(page, totalPages || 1));

        // Clear previous content
        if (tableBody) tableBody.innerHTML = '';
        if (paginationContainer) paginationContainer.innerHTML = '';

        if (totalItems === 0) {
            if (tableBody) {
                tableBody.innerHTML = '<tr><td colspan="6">No hay datos disponibles para los filtros seleccionados.</td></tr>';
            }
            return;
        }

        // Populate table with current page data
        const start = (page - 1) * PAGE_SIZE;
        const end = start + PAGE_SIZE;
        const pageData = filteredData.slice(start, end);
        populateTable(tableBody, pageData);

        // Render pagination controls
        if (paginationContainer && totalPages > 1) {
            // Previous button
            const prevLink = document.createElement('a');
            prevLink.textContent = 'Anterior';
            prevLink.href = `?tab=${tabId}&page=${page - 1}`;
            prevLink.classList.add('pagination-button');
            if (page === 1) {
                prevLink.classList.add('disabled');
                prevLink.onclick = (e) => e.preventDefault();
            }
            paginationContainer.appendChild(prevLink);

            // Page number buttons
             for (let i = 1; i <= totalPages; i++) {
                const pageLink = document.createElement('a');
                pageLink.textContent = i;
                pageLink.href = `?tab=${tabId}&page=${i}`;
                pageLink.classList.add('pagination-button');
                if (i === page) {
                    pageLink.classList.add('active');
                }
                paginationContainer.appendChild(pageLink);
            }

            // Next button
            const nextLink = document.createElement('a');
            nextLink.textContent = 'Siguiente';
            nextLink.href = `?tab=${tabId}&page=${page + 1}`;
            nextLink.classList.add('pagination-button');
             if (page === totalPages) {
                nextLink.classList.add('disabled');
                nextLink.onclick = (e) => e.preventDefault();
            }
            paginationContainer.appendChild(nextLink);
        }
    }

    function applyFiltersAndPopulate(card, page = 1) {
        const cardId = card.id;
        const variableName = variableMap[cardId];
        
        const lugarMultiselect = card.querySelector('.multiselect-container[data-tab]');
        const selectedLugarCheckboxes = lugarMultiselect.querySelectorAll('input[type="checkbox"]:checked:not(.select-all)');
        const lugarFilter = Array.from(selectedLugarCheckboxes).map(cb => cb.value);

        const dispositivoMultiselect = card.querySelector('.multiselect-container[data-type="dispositivo"]');
        const selectedDispositivoCheckboxes = dispositivoMultiselect.querySelectorAll('input[type="checkbox"]:checked:not(.select-all)');
        const dispositivoFilter = Array.from(selectedDispositivoCheckboxes).map(cb => cb.value);

        const fechaInicioFilter = card.querySelector('input[name="fecha-inicio"]').value;
        const fechaFinFilter = card.querySelector('input[name="fecha-fin"]').value;
        const allDatesCheckbox = card.querySelector('.all-dates-checkbox');
        const allDates = allDatesCheckbox ? allDatesCheckbox.checked : false;

        let filteredData = mockData.filter(item => item.variable_medida === variableName);

        if (lugarFilter.length > 0) {
            filteredData = filteredData.filter(item => lugarFilter.includes(item.lugar));
        }

        if (dispositivoFilter.length > 0) {
            filteredData = filteredData.filter(item => dispositivoFilter.includes(item.dispositivo));
        }

        if (!allDates) {
            if (fechaInicioFilter) {
                filteredData = filteredData.filter(item => item.fecha >= fechaInicioFilter);
            }
            if (fechaFinFilter) {
                filteredData = filteredData.filter(item => item.fecha <= fechaFinFilter);
            }
        }
        
        // Store filtered data for export and pagination
        card.dataset.filteredData = JSON.stringify(filteredData);

        
        // Render the requested page of the results
        renderTableWithPagination(card, page);
    }

    const menuLinks = document.querySelectorAll('.horizontal-menu a');
    const cards = document.querySelectorAll('.content-area > .card');

    function initializeAppState() {
        const params = new URLSearchParams(window.location.search);
        const activeTab = params.get('tab') || 'turbidez';
        const currentPage = parseInt(params.get('page') || '1', 10);

        // Deactivate all links and cards
        menuLinks.forEach(link => link.classList.remove('active'));
        cards.forEach(card => card.classList.remove('active'));

        // Activate the correct link and card based on URL parameter
        const activeLink = document.querySelector(`.horizontal-menu a[data-target="${activeTab}"]`);
        const activeCard = document.getElementById(activeTab);

        if (activeLink) {
            activeLink.classList.add('active');
        }

        if (activeCard) {
            activeCard.classList.add('active');
            if (variableMap[activeTab]) {
                // Apply filters first, then render the correct page
                applyFiltersAndPopulate(activeCard, currentPage);
            }
        }
    }
    
    // Initialize the view based on the URL on page load
    initializeAppState();
    
    // --- VIEW SWITCHER LOGIC ---
    document.querySelectorAll('.view-switcher').forEach(switcher => {
        switcher.addEventListener('click', (event) => {
            if (event.target.matches('.view-toggle-button')) {
                const button = event.target;
                const view = button.dataset.view;
                const card = button.closest('.card');

                // Update button states
                switcher.querySelectorAll('.view-toggle-button').forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Update content visibility
                const tableContent = card.querySelector('.table-content');
                const chartContent = card.querySelector('.chart-content');

                if (view === 'table') {
                    if (tableContent) tableContent.classList.add('active');
                    if (chartContent) chartContent.classList.remove('active');
                } else if (view === 'chart') {
                    if (tableContent) tableContent.classList.remove('active');
                    if (chartContent) chartContent.classList.add('active');
                    // Here you would typically call a function to render the chart
                    // e.g., renderChart(card);
                }
            }
        });
    });

    // --- "ALL DATES" CHECKBOX LOGIC ---
    document.querySelectorAll('.all-dates-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', (event) => {
            const card = event.target.closest('.card');
            const fechaInicioInput = card.querySelector('input[name="fecha-inicio"]');
            const fechaFinInput = card.querySelector('input[name="fecha-fin"]');

            if (event.target.checked) {
                fechaInicioInput.disabled = true;
                fechaFinInput.disabled = true;
                fechaInicioInput.value = '';
                fechaFinInput.value = '';
            } else {
                fechaInicioInput.disabled = false;
                fechaFinInput.disabled = false;
            }
        });
    });

    // --- MULTISELECT CHECKBOX LOGIC ---
    document.querySelectorAll('.multiselect-container').forEach(container => {
        const display = container.querySelector('.multiselect-display');
        const options = container.querySelector('.multiselect-options');
        const checkboxes = options.querySelectorAll('input[type="checkbox"]');
        const displaySpan = display.querySelector('span');
        const defaultText = displaySpan.textContent; // Use existing text as default
        const selectAllCheckbox = options.querySelector('.select-all');
        const itemCheckboxes = options.querySelectorAll('input[type="checkbox"]:not(.select-all)');

        const updateDisplayText = () => {
            const selected = Array.from(itemCheckboxes)
                                .filter(cb => cb.checked)
                                .map(cb => cb.parentElement.textContent.trim());
            
            if (selected.length === 0) {
                displaySpan.textContent = defaultText;
            } else if (selected.length === itemCheckboxes.length) {
                displaySpan.textContent = "Todos seleccionados";
            } else if (selected.length <= 2) {
                displaySpan.textContent = selected.join(', ');
            } else {
                displaySpan.textContent = `${selected.length} seleccionados`;
            }

            // Update "Select All" checkbox state
            if (selectAllCheckbox) {
                selectAllCheckbox.checked = selected.length === itemCheckboxes.length;
            }
        };

        display.addEventListener('click', (event) => {
            event.stopPropagation();
            // Close other multiselects before opening a new one
            document.querySelectorAll('.multiselect-options.visible').forEach(open_options => {
                if(open_options !== options) {
                    open_options.classList.remove('visible');
                }
            });
            options.classList.toggle('visible');
        });

        if (selectAllCheckbox) {
            selectAllCheckbox.addEventListener('change', () => {
                itemCheckboxes.forEach(checkbox => {
                    checkbox.checked = selectAllCheckbox.checked;
                });
                updateDisplayText();
            });
        }

        itemCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', updateDisplayText);
        });

        // Initial text
        updateDisplayText();
    });

    // Close multiselect when clicking outside
    document.addEventListener('click', (event) => {
        document.querySelectorAll('.multiselect-options.visible').forEach(options => {
            if (!options.parentElement.contains(event.target)) {
                options.classList.remove('visible');
            }
        });
    });

    // --- DELETE BUTTON LOGIC ---
    document.querySelector('.content-area').addEventListener('click', (event) => {
        if (event.target.classList.contains('delete-button')) {
            const button = event.target;
            const dataId = button.getAttribute('data-id');
            const card = button.closest('.card');
            
            if (confirm('¿Estás seguro de que quieres eliminar este registro?')) {
                // Remove from main data source
                mockData = mockData.filter(item => item.id !== dataId);
                
                // Re-apply filters and update the view
                const params = new URLSearchParams(window.location.search);
                const currentPage = parseInt(params.get('page') || '1', 10);
                applyFiltersAndPopulate(card, currentPage);

                console.log(`Deleted item with id: ${dataId}`);
            }
        }
    });

    // --- FILTER BUTTON LOGIC ---
    const filterButtons = document.querySelectorAll('.apply-filters-button');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.card');
            applyFiltersAndPopulate(card);
        });
    });

    // --- EXPORT LOGIC ---
    function exportToCsv(data, filename = 'export.csv') {
        if (data.length === 0) {
            alert("No hay datos para exportar.");
            return;
        }
        const headers = Object.keys(data[0]);
        const csvRows = [
            headers.join(','),
            ...data.map(row => headers.map(header => JSON.stringify(row[header])).join(','))
        ];
        
        const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // Note: True Excel export (.xlsx) is complex and requires a library.
    // This function creates a CSV file that Excel can open correctly.
    function exportToExcel(data, filename = 'export.xlsx') {
         if (data.length === 0) {
            alert("No hay datos para exportar.");
            return;
        }
        // For Excel, it's better to use a specific BOM for UTF-8 and tab as separator
        const headers = Object.keys(data[0]);
        const tsvRows = [
            headers.join('\t'),
            ...data.map(row => headers.map(header => String(row[header]).replace(/\s+/g, ' ')).join('\t'))
        ];
        
        const blob = new Blob(['\uFEFF' + tsvRows.join('\n')], { type: 'text/tab-separated-values;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename.endsWith('.csv') ? filename : filename.replace('.xlsx', '.csv')); // Excel reads TSV from .csv files
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    const exportButtons = document.querySelectorAll('.export-button');
    exportButtons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.card');
            const format = button.dataset.format;
            const data = JSON.parse(card.dataset.filteredData || '[]');
            const variableName = variableMap[card.id] || 'datos';
            const filename = `${variableName}_${new Date().toISOString().slice(0,10)}.${format === 'excel' ? 'xlsx' : 'csv'}`;
            
            if (format === 'csv') {
                exportToCsv(data, filename);
            } else if (format === 'excel') {
                exportToExcel(data, filename);
            }
        });
    });

    // Lógica para el submenú de configuración
    const configMenuLinks = document.querySelectorAll('.vertical-menu a');
    const configCards = document.querySelectorAll('.config-card');

    configMenuLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const targetId = link.getAttribute('data-config-target');

            configCards.forEach(card => {
                card.classList.remove('active');
            });
            configMenuLinks.forEach(lnk => {
                lnk.classList.remove('active');
            });

            const targetCard = document.getElementById(targetId);
            if (targetCard) {
                targetCard.classList.add('active');
            }
            link.classList.add('active');
        });
    });

    // --- WIFI SCANNING MODAL ---
    const scanButton = document.querySelector('.scan-button');
    const loadingModal = document.getElementById('loading-modal');

    if (scanButton && loadingModal) {
        scanButton.addEventListener('click', () => {
            loadingModal.style.display = 'flex';
            setTimeout(() => {
                loadingModal.style.display = 'none';
                // Here you would typically update the wifi list with new results
            }, 3000);
        });
    }

    // Lógica para el modal de contraseña WiFi
    const modal = document.getElementById('wifi-password-modal');
    if (modal) {
        const connectButtons = document.querySelectorAll('.connect-button');
        const modalSsid = document.getElementById('modal-ssid');
        const passwordInput = document.getElementById('wifi-password-input');
        const acceptButton = document.getElementById('modal-accept-button');
        const cancelButton = document.getElementById('modal-cancel-button');
        const togglePasswordButton = document.getElementById('toggle-password');

        let currentSsid = null;

        const openModal = (ssid) => {
            currentSsid = ssid;
            modalSsid.textContent = ssid;
            
            // Autocompletar con contraseña guardada
            const savedPasswords = JSON.parse(localStorage.getItem('hydrocheck-wifi') || '{}');
            passwordInput.value = savedPasswords[ssid] || '';

            modal.style.display = 'flex';
            passwordInput.focus();
        };

        const closeModal = () => {
            modal.style.display = 'none';
            passwordInput.value = '';
            currentSsid = null;
            // Reset password visibility
            if (passwordInput.type === 'text') {
                passwordInput.type = 'password';
                togglePasswordButton.innerHTML = '<i class="fas fa-eye"></i>';
            }
        };

        connectButtons.forEach(button => {
            button.addEventListener('click', (event) => {
                const ssid = event.target.getAttribute('data-ssid');
                if (ssid) {
                    openModal(ssid);
                }
            });
        });

        acceptButton.addEventListener('click', () => {
            if (currentSsid) {
                const savedPasswords = JSON.parse(localStorage.getItem('hydrocheck-wifi') || '{}');
                savedPasswords[currentSsid] = passwordInput.value;
                localStorage.setItem('hydrocheck-wifi', JSON.stringify(savedPasswords));
                alert(`Guardando contraseña para ${currentSsid}.`);
                // Aquí iría la lógica para conectar a la red
                closeModal();
            }
        });

        cancelButton.addEventListener('click', closeModal);
        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModal();
            }
        });

        togglePasswordButton.addEventListener('click', () => {
             const isPassword = passwordInput.type === 'password';
             passwordInput.type = isPassword ? 'text' : 'password';
             togglePasswordButton.innerHTML = isPassword ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
        });
    }

    function dividirEnPorciones(texto, longitud = 15) {
        const partes = [];
        for (let i = 0; i < texto.length; i += longitud) {
          partes.push(texto.slice(i, i + longitud));
        }
        return partes;
      }

    async function guardar_valor(nombre,valor) {
        await rxCharacteristic.writeValue(new TextEncoder().encode("X05-SVAL"));
        const porciones = dividirEnPorciones(nombre);
        // Iterar con un bucle for
        for (let i = 0; i < porciones.length; i++) {
        await rxCharacteristic.writeValue(new TextEncoder().encode(porciones[i]));
        }
        await rxCharacteristic.writeValue(new TextEncoder().encode("X05-SHCVAL"));
        const porciones2 = dividirEnPorciones(valor);
        // Iterar con un bucle for
        for (let i = 0; i < porciones2.length; i++) {
        await rxCharacteristic.writeValue(new TextEncoder().encode(porciones2[i]));
        }
        await rxCharacteristic.writeValue(new TextEncoder().encode("X05-SCLOSE"));
    }


    const save_wifi = document.getElementById('Guardar-wifi');
    const new_ssid = document.getElementById('new_ssid');
    const new_pass = document.getElementById('new_pass');
    save_wifi.addEventListener('click', async () => {
        overlay.style.display = "flex";
        if (new_ssid.value.trim() !== "" && new_pass.value.trim() !== "") {
            await guardar_valor("last_ssid", new_ssid.value);
            await guardar_valor("last_password", new_pass.value);
        }
        overlay.style.display = "none";
    });


    function toBoolean(text) {
        const falsyValues = ["false", "0", "", "no", "off", null, undefined];
        return !falsyValues.includes(String(text).toLowerCase());
    }

    const token = document.getElementById('telegram-token');
    const chat_id = document.getElementById('telegram-chat-id');
    const telbutton = document.getElementById('save-button-telegram');
    telbutton.addEventListener('click', async () => {
        overlay.style.display = "flex";
        if (token.value.trim() !== "" && chat_id.value.trim() !== "") {
            await guardar_valor("telegram_token", token.value);
            await guardar_valor("telegram_chatid", chat_id.value);
        }
        overlay.style.display = "none";
    });

    
    const url = document.getElementById('db-url');
    const name = document.getElementById('device_name');
    const btn_url = document.getElementById('save-db');
    btn_url.addEventListener('click', async () => {
        overlay.style.display = "flex";
        if (url.value.trim() !== "" && name.value.trim() !== "") {

            await guardar_valor("url", url.value);
            await guardar_valor("name", name.value);
        }
        overlay.style.display = "none";
    });
    //const boton = document.getElementById("miBoton");

    /*
    boton.addEventListener("click", () => {
      // Mostrar overlay
      overlay.style.display = "flex";

      // Esperar 2 segundos y ocultar
      setTimeout(() => {
        overlay.style.display = "none";
      }, 2000);
    });*/

    // --- DEVICE CONNECTION LOGIC ---


        // ---- variables de conexión ble ----

        let device, server, service, txCharacteristic, rxCharacteristic;

        const UART_SERVICE_UUID = "6e400001-b5a3-f393-e0a9-e50e24dcca9e";
        const RX_CHAR_UUID = "6e400003-b5a3-f393-e0a9-e50e24dcca9e"; // navegador -> PicoW
        const TX_CHAR_UUID = "6e400002-b5a3-f393-e0a9-e50e24dcca9e"; // PicoW -> navegador

        let conectado = false;


    const connectDeviceButton = document.getElementById('connect-device-button');
    const configContainer = document.querySelector('.config-container');

    if (connectDeviceButton && configContainer) {
        connectDeviceButton.addEventListener('click', async () => {
            overlay.style.display = "flex";
            //const isConnected = connectDeviceButton.classList.toggle('connected');

            //---------buscar dispositivo-----------------
            if(conectado==false){
                try {
                    device = await navigator.bluetooth.requestDevice({
                      filters: [{ name: "PicoW" }],
                      optionalServices: [UART_SERVICE_UUID]
                    });
                
                    server = await device.gatt.connect();
                    service = await server.getPrimaryService(UART_SERVICE_UUID);
                
                    txCharacteristic = await service.getCharacteristic(TX_CHAR_UUID);
                    rxCharacteristic = await service.getCharacteristic(RX_CHAR_UUID);
                
                    // Notificaciones PicoW -> navegador
                    await txCharacteristic.startNotifications();
                    txCharacteristic.addEventListener("characteristicvaluechanged", e => {
                      let msg = new TextDecoder().decode(e.target.value);
                      if(msg == "ENDx01.end"){
                        get_vars = false;
                        //console.log(procesador_comandos);
                        let variable = procesador_comandos.split(",");
                        console.log(variable);
                        document.getElementById('turbidez-min').value = parseFloat(variable[0]);
                        document.getElementById('turbidez-min-disable').checked = toBoolean(variable[1]);
                        document.getElementById('turbidez-max').value = parseFloat(variable[2]);
                        document.getElementById('turbidez-max-disable').checked = toBoolean(variable[3]);
                        document.getElementById('tds-min').value = parseFloat(variable[4]);
                        document.getElementById('tds-min-disable').checked = toBoolean(variable[5]);
                        document.getElementById('tds-max').value = parseFloat(variable[6]);
                        document.getElementById('tds-max-disable').checked = toBoolean(variable[7]);
                        document.getElementById('conductividad-min').value = parseFloat(variable[8]);
                        document.getElementById('conductividad-min-disable').checked = toBoolean(variable[9]);
                        document.getElementById('conductividad-max').value = parseFloat(variable[10]);
                        document.getElementById('conductividad-max-disable').checked = toBoolean(variable[11]);
                        document.getElementById('ph-min').value = parseFloat(variable[12]);
                        document.getElementById('ph-min-disable').checked = toBoolean(variable[13]);
                        document.getElementById('ph-max').value = parseFloat(variable[14]);
                        document.getElementById('ph-max-disable').checked = toBoolean(variable[15]);
                        document.getElementById('temperatura-min').value = parseFloat(variable[16]);
                        document.getElementById('temperatura-min-disable').checked = toBoolean(variable[17]);
                        document.getElementById('temperatura-max').value = parseFloat(variable[18]);
                        document.getElementById('temperatura-max-disable').checked = toBoolean(variable[19]);
                        document.getElementById('telegram-token').value = String(variable[20]);
                        document.getElementById('telegram-chat-id').value = String(variable[21]);
                        new_ssid.value = String(variable[22]);
                        document.getElementById('device_name').value = String(variable[23]);
                        document.getElementById('db-url').value = String(variable[24]);

                      }else if(get_vars==true){
                        procesador_comandos = procesador_comandos + msg;
                      }
                      //addLog(msg, "Pico W");
                      console.log(msg);
                    });
                
                    //addLog("✅ Conectado correctamente", "Sistema");
                    //document.getElementById("disconnect").disabled = false;
                    //document.getElementById("connect").disabled = true;
                    const isConnected = connectDeviceButton.classList.toggle('connected');
                    connectDeviceButton.textContent = 'Desconectar';
                    configContainer.classList.remove('disabled');
                    conectado = true;

                    get_vars = true;
                    procesador_comandos = "";
                    await rxCharacteristic.writeValue(new TextEncoder().encode("x00-INIT"));
                  } catch (err) {
                    console.error(err);
                  }
    
                //====================================================================
            }else{
                try {
                    if (device && device.gatt.connected) {
                        await device.gatt.disconnect();
                        //addLog("🔌 Desconectado", "Sistema");
                        connectDeviceButton.textContent = 'Conectar';
                        configContainer.classList.add('disabled');
                        const isConnected = connectDeviceButton.classList.toggle('connected');
                        conectado = false;
                    }
                  } catch (err) {
                    console.error(err);
                    //addLog("Error al desconectar: " + err, "Sistema");
                  }
                  //document.getElementById("disconnect").disabled = true;
                  //document.getElementById("connect").disabled = false;
            }
            

            /*
            if (isConnected) {
                connectDeviceButton.textContent = 'Desconectar';
                configContainer.classList.remove('disabled');
            } else {
                connectDeviceButton.textContent = 'Conectar';
                configContainer.classList.add('disabled');
            }*/

                overlay.style.display = "none";
        });
    }

    //connectDeviceButton.textContent = 'Desconectar';
    //                configContainer.classList.remove('disabled');

    const Params_save_button = document.getElementById('Guardar-parametros');
    Params_save_button.addEventListener('click', async () => {

        if(document.getElementById('turbidez-min').value==''){
            document.getElementById('turbidez-min').value = 0;
        }
        if(document.getElementById('turbidez-max').value==''){
            document.getElementById('turbidez-max').value = 5000;
        }
        if(document.getElementById('tds-min').value==''){
            document.getElementById('tds-min').value = 0;
        }
        if(document.getElementById('tds-max').value==''){
            document.getElementById('tds-max').value = 1000;
        }
        if(document.getElementById('conductividad-min').value==''){
            document.getElementById('conductividad-min').value = 0;
        }
        if(document.getElementById('conductividad-max').value==''){
            document.getElementById('conductividad-max').value = 2000;
        }
        if(document.getElementById('ph-min').value==''){
            document.getElementById('ph-min').value = 0;
        }
        if(document.getElementById('ph-max').value==''){
            document.getElementById('ph-max').value = 14;
        }
        if(document.getElementById('temperatura-min').value==''){
            document.getElementById('temperatura-min').value = 0;
        }
        if(document.getElementById('temperatura-max').value==''){
            document.getElementById('temperatura-max').value = 100;
        }

        overlay.style.display = "flex";
        await guardar_valor("turbidez_min_limit", document.getElementById('turbidez-min').value);
        await guardar_valor("turbidez_min_limit_enable", String(document.getElementById('turbidez-min-disable').checked));
        await guardar_valor("turbidez_max_limit", document.getElementById('turbidez-max').value);
        await guardar_valor("turbidez_max_limit_enable", String(document.getElementById('turbidez-max-disable').checked));

        await guardar_valor("tds_min_limit", document.getElementById('tds-min').value);
        await guardar_valor("tds_min_limit_enable", String(document.getElementById('tds-min-disable').checked));
        await guardar_valor("tds_max_limit", document.getElementById('tds-max').value);
        await guardar_valor("tds_max_limit_enable", String(document.getElementById('tds-max-disable').checked));

        await guardar_valor("conductividad_min_limit", document.getElementById('conductividad-min').value);
        await guardar_valor("conductividad_min_limit_enable", String(document.getElementById('conductividad-min-disable').checked));
        await guardar_valor("conductividad_max_limit", document.getElementById('conductividad-max').value);
        await guardar_valor("conductividad_max_limit_enable", String(document.getElementById('conductividad-max-disable').checked));

        await guardar_valor("ph_min", document.getElementById('ph-min').value);
        await guardar_valor("ph_min_e", String(document.getElementById('ph-min-disable').checked));
        await guardar_valor("ph_max", document.getElementById('ph-max').value);
        await guardar_valor("ph_max_e", String(document.getElementById('ph-max-disable').checked));

        /*
        await guardar_valor("OLV", document.getElementById('oxigeno-min').value);
        await guardar_valor("OLE", String(document.getElementById('oxigeno-min-disable').checked));
        await guardar_valor("OHV", document.getElementById('oxigeno-max').value);
        await guardar_valor("OHE", String(document.getElementById('oxigeno-max-disable').checked));
        */

        await guardar_valor("Temperatura_min_limit", document.getElementById('temperatura-min').value);
        await guardar_valor("Temperatura_min_enable", String(document.getElementById('temperatura-min-disable').checked));
        await guardar_valor("Temperatura_max_limit", document.getElementById('temperatura-max').value);
        await guardar_valor("Temperatura_max_enable", String(document.getElementById('temperatura-max-disable').checked));
        overlay.style.display = "none";
    });











    

});


