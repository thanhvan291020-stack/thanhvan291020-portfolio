$(function() {
    $('.animLoading').hide();
    $("#consume").click(function() {
        $('.animLoading').show();
        var url = new URLSearchParams(location.search).has("loi")
            ? "../data/error-404.txt"
            : "../data/cities.json"; 
        $("#results").html("<ul></ul>");
        $.get(url)
            // done will happen first
            .done(function(data) {
                $.each(data, function(index,value) {
                    var li = $('<li/>').html(value.name);
                    li.appendTo("div#results ul");                
                });
            })
            // if error occurs will execute, but before always()
            .fail(function(xhr,status,error) {
                alert("failed loading data - status=" + status +
                          " error=" + error);
            })
            // always should be last
            .always(function(data) {
                $('.animLoading').fadeOut("slow");
            });
    });
});