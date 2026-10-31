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
$(function () {
  $('[data-ai-quiz]').each(function () {
    var quiz = $(this);
    var answered = 0;
    var correct = 0;

    quiz.find('.ai-exercise-quiz__options button').on('click', function () {
      var option = $(this);
      var question = option.closest('.ai-exercise-quiz__question');
      var feedback = question.find('.ai-exercise-quiz__feedback');

      if (question.hasClass('is-answered')) {
        return;
      }

      question.addClass('is-answered');
      question.find('button').prop('disabled', true);
      answered += 1;

      if (option.data('correct') === true) {
        correct += 1;
        option.addClass('is-correct');
        feedback.text('Correct.').addClass('is-correct');
      } else {
        option.addClass('is-wrong');
        question.find('[data-correct="true"]').addClass('is-correct');
        feedback.text('Wrong. The correct answer is highlighted.').addClass('is-wrong');
      }

      if (answered === quiz.find('.ai-exercise-quiz__question').length) {
        quiz.find('.ai-exercise-quiz__score').text('Quiz complete: ' + correct + ' of ' + answered + ' correct.');
      }
    });
  });
});
