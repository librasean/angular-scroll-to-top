const { test, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');

const angularSource = fs.readFileSync(require.resolve('angular/angular.js'), 'utf8');
const componentSource = fs.readFileSync(require.resolve('../scrollToTop.js'), 'utf8');

let window, host, frames, scrollListeners;

beforeEach(() => {
    const dom = new JSDOM('<div id="host"><scroll-to-top></scroll-to-top></div>', {
        runScripts: 'outside-only',
    });
    window = dom.window;
    frames = [];
    window.requestAnimationFrame = (callback) => frames.push(callback);
    window.cancelAnimationFrame = () => {};
    Object.defineProperty(window, 'pageYOffset', { value: 0, writable: true });
    window.scrollTo = (x, y) => {
        window.pageYOffset = y;
        window.dispatchEvent(new window.Event('scroll'));
    };
    scrollListeners = 0;
    const { addEventListener, removeEventListener } = window;
    window.addEventListener = (type, ...rest) => {
        if (type === 'scroll') scrollListeners++;
        addEventListener.call(window, type, ...rest);
    };
    window.removeEventListener = (type, ...rest) => {
        if (type === 'scroll') scrollListeners--;
        removeEventListener.call(window, type, ...rest);
    };
    window.eval(angularSource);
    window.eval(componentSource);

    host = window.document.getElementById('host');
    window.angular.bootstrap(host, ['scrollToTop'], { strictDi: true });
});

afterEach(() => window.close());

const chevron = () => host.querySelector('.chevron');
const click = () => chevron().dispatchEvent(new window.Event('click', { bubbles: true }));
const runFrame = () => frames.shift()();

test('is hidden at the top of the page', () => {
    assert.equal(chevron(), null);
});

test('fades in once the page is scrolled down', () => {
    window.scrollTo(0, 500);
    assert.ok(chevron().classList.contains('fadeIn'));
});

test('clicking scrolls to the top and hides the chevron', () => {
    window.scrollTo(0, 500);
    click();
    while (frames.length) runFrame();
    assert.equal(window.pageYOffset, 0);
    assert.equal(chevron(), null);
});

test('fades out while scrolling to the top, then fades in next time', () => {
    window.scrollTo(0, 500);
    click();
    runFrame();
    assert.ok(chevron().classList.contains('fadeOut'));
    assert.ok(!chevron().classList.contains('fadeIn'));

    while (frames.length) runFrame();
    window.scrollTo(0, 500);
    assert.ok(chevron().classList.contains('fadeIn'));
});

test('removes its scroll listener when destroyed', () => {
    assert.equal(scrollListeners, 1);
    window.angular.element(host.querySelector('scroll-to-top')).isolateScope().$destroy();
    assert.equal(scrollListeners, 0);
});
