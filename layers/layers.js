ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3844").setExtent([542607.011347, 403923.117423, 559340.390600, 415271.853521]);
var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_LimitaUATBreaza_1 = new ol.format.GeoJSON();
var features_LimitaUATBreaza_1 = format_LimitaUATBreaza_1.readFeatures(json_LimitaUATBreaza_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_LimitaUATBreaza_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitaUATBreaza_1.addFeatures(features_LimitaUATBreaza_1);
var lyr_LimitaUATBreaza_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitaUATBreaza_1, 
                style: style_LimitaUATBreaza_1,
                popuplayertitle: 'Limita UAT Breaza',
                interactive: true,
                title: '<img src="styles/legend/LimitaUATBreaza_1.png" /> Limita UAT Breaza'
            });
var format_AdreseBreaza_2 = new ol.format.GeoJSON();
var features_AdreseBreaza_2 = format_AdreseBreaza_2.readFeatures(json_AdreseBreaza_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_AdreseBreaza_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AdreseBreaza_2.addFeatures(features_AdreseBreaza_2);
var lyr_AdreseBreaza_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AdreseBreaza_2, 
                style: style_AdreseBreaza_2,
                popuplayertitle: 'Adrese Breaza',
                interactive: true,
    title: 'Adrese Breaza<br />\
    <img src="styles/legend/AdreseBreaza_2_0.png" /> Breaza De Jos<br />\
    <img src="styles/legend/AdreseBreaza_2_1.png" /> Breaza De Sus<br />\
    <img src="styles/legend/AdreseBreaza_2_2.png" /> Frasinet<br />\
    <img src="styles/legend/AdreseBreaza_2_3.png" /> Gura Beliei<br />\
    <img src="styles/legend/AdreseBreaza_2_4.png" /> Nistoresti<br />\
    <img src="styles/legend/AdreseBreaza_2_5.png" /> Podu Corbului<br />\
    <img src="styles/legend/AdreseBreaza_2_6.png" /> Podu Vadului<br />\
    <img src="styles/legend/AdreseBreaza_2_7.png" /> Surdesti<br />\
    <img src="styles/legend/AdreseBreaza_2_8.png" /> Valea Tarsei<br />' });
var format_LocatieLidlBreaza_3 = new ol.format.GeoJSON();
var features_LocatieLidlBreaza_3 = format_LocatieLidlBreaza_3.readFeatures(json_LocatieLidlBreaza_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_LocatieLidlBreaza_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LocatieLidlBreaza_3.addFeatures(features_LocatieLidlBreaza_3);
var lyr_LocatieLidlBreaza_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LocatieLidlBreaza_3, 
                style: style_LocatieLidlBreaza_3,
                popuplayertitle: 'Locatie Lidl Breaza',
                interactive: true,
                title: '<img src="styles/legend/LocatieLidlBreaza_3.png" /> Locatie Lidl Breaza'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_LimitaUATBreaza_1.setVisible(true);lyr_AdreseBreaza_2.setVisible(true);lyr_LocatieLidlBreaza_3.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_LimitaUATBreaza_1,lyr_AdreseBreaza_2,lyr_LocatieLidlBreaza_3];
lyr_LimitaUATBreaza_1.set('fieldAliases', {'Judet': 'Judet', 'Natcode': 'Natcode', 'UAT': 'UAT', });
lyr_AdreseBreaza_2.set('fieldAliases', {'ID': 'ID', 'Judet': 'Judet', 'UAT': 'UAT', 'Localitate': 'Localitate', 'Siruta': 'Siruta', 'Tip_Strada': 'Tip_Strada', 'Strada': 'Strada', 'Numar': 'Numar', 'Gospodarii': 'Gospodarii', 'Cod_Postal': 'Cod_Postal', });
lyr_LocatieLidlBreaza_3.set('fieldAliases', {'Sector_Judet': 'Sector_Judet', 'Localitate': 'Localitate', 'Lidl': 'Lidl', 'Tip_Strada': 'Tip_Strada', 'Strada': 'Strada', 'Nr': 'Nr', 'Obs': 'Obs', 'Latitudine': 'Latitudine', 'Longitudine': 'Longitudine', 'Locatie': 'Locatie', });
lyr_LimitaUATBreaza_1.set('fieldImages', {'Judet': 'TextEdit', 'Natcode': 'TextEdit', 'UAT': 'TextEdit', });
lyr_AdreseBreaza_2.set('fieldImages', {'ID': 'TextEdit', 'Judet': 'TextEdit', 'UAT': 'TextEdit', 'Localitate': 'TextEdit', 'Siruta': 'TextEdit', 'Tip_Strada': 'TextEdit', 'Strada': 'TextEdit', 'Numar': 'TextEdit', 'Gospodarii': 'TextEdit', 'Cod_Postal': 'TextEdit', });
lyr_LocatieLidlBreaza_3.set('fieldImages', {'Sector_Judet': 'TextEdit', 'Localitate': 'TextEdit', 'Lidl': 'TextEdit', 'Tip_Strada': 'TextEdit', 'Strada': 'TextEdit', 'Nr': 'TextEdit', 'Obs': 'TextEdit', 'Latitudine': 'TextEdit', 'Longitudine': 'TextEdit', 'Locatie': 'TextEdit', });
lyr_LimitaUATBreaza_1.set('fieldLabels', {'Judet': 'no label', 'Natcode': 'no label', 'UAT': 'no label', });
lyr_AdreseBreaza_2.set('fieldLabels', {'ID': 'no label', 'Judet': 'no label', 'UAT': 'no label', 'Localitate': 'no label', 'Siruta': 'no label', 'Tip_Strada': 'no label', 'Strada': 'no label', 'Numar': 'header label - visible with data', 'Gospodarii': 'no label', 'Cod_Postal': 'no label', });
lyr_LocatieLidlBreaza_3.set('fieldLabels', {'Sector_Judet': 'no label', 'Localitate': 'no label', 'Lidl': 'no label', 'Tip_Strada': 'no label', 'Strada': 'no label', 'Nr': 'no label', 'Obs': 'no label', 'Latitudine': 'no label', 'Longitudine': 'no label', 'Locatie': 'no label', });
lyr_LocatieLidlBreaza_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});