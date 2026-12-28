// The page's first script, as the old Studio has it: it makes the one shared name.
window.PORTAL = { views: {}, view: function (name, mount) { this.views[name] = mount; } };
