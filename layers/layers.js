var wms_layers = [];


        var lyr_GoogleTerrainHybrid_0 = new ol.layer.Tile({
            'title': 'Google Terrain Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });
var format_Feudebrousse_1 = new ol.format.GeoJSON();
var features_Feudebrousse_1 = format_Feudebrousse_1.readFeatures(json_Feudebrousse_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Feudebrousse_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Feudebrousse_1.addFeatures(features_Feudebrousse_1);
var lyr_Feudebrousse_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Feudebrousse_1, 
                style: style_Feudebrousse_1,
                popuplayertitle: 'Feu de brousse',
                interactive: true,
                title: '<img src="styles/legend/Feudebrousse_1.png" /> Feu de brousse'
            });
var format_Rgions_2 = new ol.format.GeoJSON();
var features_Rgions_2 = format_Rgions_2.readFeatures(json_Rgions_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rgions_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rgions_2.addFeatures(features_Rgions_2);
var lyr_Rgions_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rgions_2, 
                style: style_Rgions_2,
                popuplayertitle: 'Régions',
                interactive: true,
                title: '<img src="styles/legend/Rgions_2.png" /> Régions'
            });

lyr_GoogleTerrainHybrid_0.setVisible(true);lyr_Feudebrousse_1.setVisible(true);lyr_Rgions_2.setVisible(true);
var layersList = [lyr_GoogleTerrainHybrid_0,lyr_Feudebrousse_1,lyr_Rgions_2];
lyr_Feudebrousse_1.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'ACQ_DATE': 'ACQ_DATE', 'NOM': 'NOM', 'Classe_1': 'Classe_1', 'Sup_ha': 'Sup_ha', });
lyr_Rgions_2.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'ogr_fid': 'ogr_fid', 'objectid_2': 'objectid_2', 'objectid': 'objectid', 'statut': 'statut', 'cod_reg': 'cod_reg', 'reg': 'reg', 'shape_leng': 'shape_leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_Feudebrousse_1.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'ACQ_DATE': 'DateTime', 'NOM': 'TextEdit', 'Classe_1': 'TextEdit', 'Sup_ha': 'TextEdit', });
lyr_Rgions_2.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'ogr_fid': 'TextEdit', 'objectid_2': 'TextEdit', 'objectid': 'TextEdit', 'statut': 'TextEdit', 'cod_reg': 'TextEdit', 'reg': 'TextEdit', 'shape_leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Feudebrousse_1.set('fieldLabels', {'OBJECTID_1': 'no label', 'ACQ_DATE': 'no label', 'NOM': 'header label - always visible', 'Classe_1': 'no label', 'Sup_ha': 'no label', });
lyr_Rgions_2.set('fieldLabels', {'OBJECTID_1': 'no label', 'ogr_fid': 'no label', 'objectid_2': 'no label', 'objectid': 'no label', 'statut': 'no label', 'cod_reg': 'no label', 'reg': 'header label - always visible', 'shape_leng': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_Rgions_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});