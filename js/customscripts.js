$(document).ready(function() {
    anchors.add('h2,h3,h4,h5');
});

$(function() {
    var tabsState = JSON.parse(localStorage.getItem("tabs-state") || "{}");

    $('a[data-toggle="pill"], a[data-toggle="tab"]').on('shown.bs.tab', function(e) {
        var tabs = $(e.target).parents("ul.nav.nav-pills, ul.nav.nav-tabs");
        tabsState[tabs.attr("id")] = $(e.target).attr("href");
        localStorage.setItem("tabs-state", JSON.stringify(tabsState));
    });

    $.each(tabsState, function(containerId, href) {
        $("#" + containerId + " a[href='" + href + "']").tab('show');
    });
});
