(function () {

  var sidebarEl = document.getElementById('sidebar');
  var overlayEl = document.getElementById('overlay');
  var mainWrapperEl = document.getElementById('mainWrapper');
  var isMobile = function () { return window.innerWidth <= 768; };
  var sidebarCollapsed = false;

  function openSidebar() {
    sidebarEl.classList.add('sidebar-open');
    overlayEl.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    sidebarEl.classList.remove('sidebar-open');
    overlayEl.classList.remove('active');
    document.body.style.overflow = '';
  }

  function toggleSidebar() {
    if (isMobile()) {
      if (sidebarEl.classList.contains('sidebar-open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    } else {
      sidebarCollapsed = !sidebarCollapsed;
      if (sidebarCollapsed) {
        sidebarEl.classList.add('collapsed');
        mainWrapperEl.classList.add('expanded');
        document.querySelectorAll('.nav-item.open').forEach(function (el) {
          el.classList.remove('open');
        });
      } else {
        sidebarEl.classList.remove('collapsed');
        mainWrapperEl.classList.remove('expanded');
      }
    }
  }

  window.openSidebar = openSidebar;
  window.closeSidebar = closeSidebar;
  window.toggleSidebar = toggleSidebar;

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSidebar();
  });

  window.addEventListener('resize', function () {
    if (!isMobile()) {
      closeSidebar();
    }
  });

  //window.toggleDropdown = function (itemId, event) {
  //  if (event) event.stopPropagation();
  //  if (sidebarCollapsed && !isMobile()) return;
  //  var item = document.getElementById(itemId);
  //  var isOpen = item.classList.contains('open');
  //  document.querySelectorAll('.nav-item.open').forEach(function (el) {
  //    el.classList.remove('open');
  //  });
  //  if (!isOpen) {
  //    item.classList.add('open');
  //  }
    //};
    window.toggleDropdown = function (itemId, event) {
        if (event) event.stopPropagation();
        if (sidebarCollapsed && !isMobile()) return;

        var item = document.getElementById(itemId);
        item.classList.toggle('open');
    };

  window.setActive = function (itemId, event) {
    if (event) event.preventDefault();

    document.querySelectorAll('.nav-item').forEach(function (el) {
      el.classList.remove('active');
    });
    document.querySelectorAll('.dropdown-menu li a').forEach(function (a) {
      a.classList.remove('sub-active');
    });

    document.getElementById(itemId).classList.add('active');

    if (event && event.target && event.target.closest('.dropdown-menu')) {
      event.target.closest('a').classList.add('sub-active');
    }

    if (isMobile()) {
      closeSidebar();
    }
  };

  window.handleLogout = function () {
    if (confirm('Are you sure you want to log out?')) {      
        window.location.href ="/Account/Logout"
    }
  };
   document.getElementById('nav-dashboard').classList.add('active');


})();
