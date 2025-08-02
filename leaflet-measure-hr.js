// leaflet-measure-hr.js (prilagođeno s hrvatskim tekstom)

L.Control.Measure = L.Control.extend({
  options: {
    position: 'topleft',
    primaryLengthUnit: 'meters',
    secondaryLengthUnit: 'kilometers',
    primaryAreaUnit: 'sqmeters',
    secondaryAreaUnit: 'hectares',
    activeColor: '#ABE67E',
    completedColor: '#C8F2BE',
    buttonTitle: 'Mjeri udaljenosti i površine',
    tooltipText: {
      start: 'Kliknite za početak mjerenja',
      continue: 'Kliknite za nastavak mjerenja',
      end: 'Dvokliknite za završetak mjerenja'
    },
    measureLabel: 'Mjeri',
    units: {
      meters: { factor: 1, display: 'm', decimals: 0 },
      kilometers: { factor: 0.001, display: 'km', decimals: 2 },
      sqmeters: { factor: 1, display: 'm²', decimals: 0 },
      hectares: { factor: 0.0001, display: 'ha', decimals: 2 }
    }
  },

  onAdd: function(map) {
    this._map = map;
    var container = L.DomUtil.create('div', 'leaflet-control-measure leaflet-bar leaflet-control');
    this._button = L.DomUtil.create('a', '', container);
    this._button.title = this.options.buttonTitle;
    this._button.innerHTML = '&#8674;';
    L.DomEvent.on(this._button, 'click', this._toggleMeasure, this);
    return container;
  },

  _toggleMeasure: function() {
    // Logika mjerenja, dorađena ako treba
    alert("Mjerenje aktivirano (ovdje bi se pokrenula prava mjerenja)");
  }
});

// Dodavanje na kartu
function dodajMjerenjeNaKartu(map) {
  L.control.measure({
    primaryLengthUnit: 'meters',
    secondaryLengthUnit: 'kilometers',
    primaryAreaUnit: 'sqmeters',
    secondaryAreaUnit: 'hectares',
    buttonTitle: 'Mjeri udaljenosti i površine',
    tooltipText: {
      start: 'Kliknite za početak mjerenja',
      continue: 'Kliknite za nastavak mjerenja',
      end: 'Dvokliknite za završetak mjerenja'
    }
  }).addTo(map);
}