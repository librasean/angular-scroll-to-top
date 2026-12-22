# angular-scroll-to-top
No Dependency Scroll To Top Component for angular 1

### Installation

```sh
$ npm install angular angular-scroll-to-top
```

Requires AngularJS 1.6.2 or later (1.x only). AngularJS itself reached end of life
in January 2022, and 1.8.3 is its final release.

-Include the src and css file
For example:


```html
    <link rel="stylesheet" href="node_modules/angular-scroll-to-top/scroll.css" />
    <script src="node_modules/angular-scroll-to-top/scrollToTop.js"></script>
```

<p><em>es6</em></p>

```javascript
import 'angular-scroll-to-top/scrollToTop';
```

-Then include the module into your angular app:

```javascript
angular.module('myApp',['scrollToTop']);
```

-And finally include the component somewhere in the app via HTML:
```html
<scroll-to-top></scroll-to-top>
```

### Implementation:

All logic is contained in isolate scope,
Standard javascript + CSS are used for the animations and scrolling.

The only Dependency injections are $window and $scope into the components scope.

### Development

Want to contribute? Great!

```sh
$ npm install
$ npm test
```

### Todos

 - Improve look of scroll icon
 - Add Code Comments
 - Add Night Mode

License
----

MIT

**Free Software, Hell Yeah!**