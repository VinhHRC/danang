var wms_layers = [];


        var lyr_Satellitehybrid_0 = new ol.layer.Tile({
            'title': 'Satellite hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleTerrain_1 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=p&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_Flood17102020_2 = new ol.format.GeoJSON();
var features_Flood17102020_2 = format_Flood17102020_2.readFeatures(json_Flood17102020_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Flood17102020_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Flood17102020_2.addFeatures(features_Flood17102020_2);
var lyr_Flood17102020_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Flood17102020_2, 
                style: style_Flood17102020_2,
                popuplayertitle: 'Flood17102020',
                interactive: true,
                title: '<img src="styles/legend/Flood17102020_2.png" /> Flood17102020'
            });
var format_Flood15102022_3 = new ol.format.GeoJSON();
var features_Flood15102022_3 = format_Flood15102022_3.readFeatures(json_Flood15102022_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Flood15102022_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Flood15102022_3.addFeatures(features_Flood15102022_3);
var lyr_Flood15102022_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Flood15102022_3, 
                style: style_Flood15102022_3,
                popuplayertitle: 'Flood15102022',
                interactive: true,
                title: '<img src="styles/legend/Flood15102022_3.png" /> Flood15102022'
            });
var format_Flood28102025_4 = new ol.format.GeoJSON();
var features_Flood28102025_4 = format_Flood28102025_4.readFeatures(json_Flood28102025_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Flood28102025_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Flood28102025_4.addFeatures(features_Flood28102025_4);
var lyr_Flood28102025_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Flood28102025_4, 
                style: style_Flood28102025_4,
                popuplayertitle: 'Flood28102025',
                interactive: true,
                title: '<img src="styles/legend/Flood28102025_4.png" /> Flood28102025'
            });

lyr_Satellitehybrid_0.setVisible(true);lyr_GoogleTerrain_1.setVisible(true);lyr_Flood17102020_2.setVisible(true);lyr_Flood15102022_3.setVisible(true);lyr_Flood28102025_4.setVisible(true);
var layersList = [lyr_Satellitehybrid_0,lyr_GoogleTerrain_1,lyr_Flood17102020_2,lyr_Flood15102022_3,lyr_Flood28102025_4];
lyr_Flood17102020_2.set('fieldAliases', {'label': 'label', });
lyr_Flood15102022_3.set('fieldAliases', {'label': 'label', });
lyr_Flood28102025_4.set('fieldAliases', {'label': 'label', });
lyr_Flood17102020_2.set('fieldImages', {'label': '', });
lyr_Flood15102022_3.set('fieldImages', {'label': '', });
lyr_Flood28102025_4.set('fieldImages', {'label': '', });
lyr_Flood17102020_2.set('fieldLabels', {'label': 'no label', });
lyr_Flood15102022_3.set('fieldLabels', {'label': 'no label', });
lyr_Flood28102025_4.set('fieldLabels', {'label': 'no label', });
lyr_Flood28102025_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});