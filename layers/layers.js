var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'ฟาร์มเพาะเลี้ยงปลาช่อน',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> ฟาร์มเพาะเลี้ยงปลาช่อน'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr__1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr__1];
lyr__1.set('fieldAliases', {'NO.': 'NO.', 'Tumbom': 'Tumbom', 'Amphone': 'Amphone', 'Province': 'Province', 'Lat.': 'Lat.', 'Lon.': 'Lon.', 'Source': 'Source', });
lyr__1.set('fieldImages', {'NO.': '', 'Tumbom': '', 'Amphone': '', 'Province': '', 'Lat.': '', 'Lon.': '', 'Source': '', });
lyr__1.set('fieldLabels', {'NO.': 'no label', 'Tumbom': 'no label', 'Amphone': 'no label', 'Province': 'no label', 'Lat.': 'no label', 'Lon.': 'no label', 'Source': 'no label', });
lyr__1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});