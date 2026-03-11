(() => {
  const mapEl = document.getElementById('contactsMap');
  if (!mapEl || typeof L === 'undefined') return;

  const offices = {
    main: {
      key: 'main',
      title: 'Головной офис',
      address:
        'г. Усть-Кут, ул. Кирова, д.21А, помещение 2Б, 666784, Иркутская область',
      lat: 56.781478, 
      lon: 105.747573,
    },
    extra: {
      key: 'extra',
      title: 'Дополнительный офис',
      address:
        'г. Иркутск, ул. Байкальская, 295А, офис 33, 664050, Иркутская область',
      lat: 52.256656, 
      lon: 104.360961,
    },
  };

  const brandLabel = 'Хотой Логистика';
  const icon = L.divIcon({
    className: 'map_marker',
    html: `
      <div class="map_marker__pin"></div>
      <div class="map_marker__label">${brandLabel}</div>
    `,
    iconSize: [160, 90],
    iconAnchor: [80, 70],
  });

  const map = L.map(mapEl, {
    zoomControl: false,
    scrollWheelZoom: false,
  });

  L.control
    .zoom({
      position: 'topright',
    })
    .addTo(map);

  // Start from light tiles, then tint to navy via CSS filter (no API key)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    maxZoom: 20,
  }).addTo(map);

  const markers = {};
  Object.values(offices).forEach((o) => {
    markers[o.key] = L.marker([o.lat, o.lon], { icon, keyboard: false }).addTo(map);
  });

  const bounds = L.latLngBounds(
    Object.values(offices).map((o) => [o.lat, o.lon])
  );
  map.fitBounds(bounds, { padding: [40, 40] });

  const tabBtns = Array.from(document.querySelectorAll('.map_tab__btn'));

  const setActiveOffice = (key) => {
    tabBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.office === key));

    const o = offices[key];
    const target = markers[key];
    if (!o || !target) return;

    map.flyTo([o.lat, o.lon], Math.max(map.getZoom(), 14), { duration: 0.7 });
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => setActiveOffice(btn.dataset.office));
  });

  // Initial state
  setActiveOffice('main');

  // Fix sizing when page loads with fonts/layout settling
  setTimeout(() => map.invalidateSize(), 200);
})();

