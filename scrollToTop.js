angular.module('scrollToTop',[])
.component('scrollToTop',  {
    controller: ['$window', '$scope', function($window, $scope) {
        $scope.scrollToTop = function() {
            var id = requestAnimationFrame(smoothScrollUp);
            changeFade("fadeOut");
        };

        function smoothScrollUp(){
            if($window.pageYOffset <= 21) {
                $window.scrollTo(0, 0);
                cancelAnimationFrame(id);
            } else {
                $window.scrollTo(0, $window.pageYOffset - 20);
                var id = requestAnimationFrame(smoothScrollUp);
            }
        }

        $scope.atTop = function(){
            if($window.pageYOffset < 50) {
                changeFade("fadeIn");
                return true;
            }
            return false;
        };

        $scope.fade = 'fadeIn';

        function changeFade(newFade) {
            $scope.fade = newFade;
        };

        function onScroll() {
            $scope.visible = false;
            $scope.$apply();
        }

        angular.element($window).on("scroll", onScroll);
        $scope.$on("$destroy", function() {
            angular.element($window).off("scroll", onScroll);
        });
    }],
    template: `<div style="top: auto;right: 20px;bottom: 20px;left: auto;position: fixed !important;">
<span
    ng-if="!atTop()" 
    ng-click="scrollToTop()"
    class="chevron animated"
    ng-class="fade">
</span>
</div>`,
    transclude: true
    }
);

