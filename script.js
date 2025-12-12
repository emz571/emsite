/*
script
Emma Janousek
12/1/25
*/



// Hamburger menu function
function menu() {
	var navlinks = document.getElementById("nav-links");
	var menuicon = document.getElementById("icon");
	if (navlinks.style.display === "block") {
		navlinks.style.display = "none";
		menuicon.style.color = "#000";
	} else {
		navlinks.style.display = "block";
		menuicon.style.color = "#000";
	}
}
