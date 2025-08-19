function parse_table_xml(data/*:string*/, opts)/*:Table*/ {
	var tabletag = str_match_xml_ns(data, "table");
	var tm = tabletag[0].match(/<(?:\w+:)?table[^<>]*>/);
	var tableattrs = parsexmltag(tm[0]);
	var name = tableattrs["name"];
	var displayName = tableattrs["displayName"];
	var ref = tableattrs["ref"];
	var columns = [];
	var clmntag = str_match_xml_ns(data, "tableColumns");
	if(clmntag && clmntag[1]) clmntag[1].split(/<\w*:?tableColumn/).forEach(function(x) {
		if (x === "" || x.trim() === "") return;
		var colAttrs = parsexmltag(x);
		columns.push({name: colAttrs["name"],
						id: colAttrs["id"]});
	});
	var table = {name: name,
					displayname: displayName,
					ref: ref,
					columns: columns};
	return table;
}
