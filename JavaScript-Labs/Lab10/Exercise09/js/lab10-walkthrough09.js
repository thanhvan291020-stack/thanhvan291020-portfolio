$(function() {
    $("#consume").click(function() {
        var url = "../data/cities.json";
        $("#results").html("<ul></ul>");
        $.get(url, function (data, status) {
            if (status == "success") {
                $.each(data, function(index,value) {
                    var li = $('<li/>').html(value.name);
                    li.appendTo("div#results ul");                
                });
            }
        });
    });
});