const hour = new Date().getHours();
let greeting = "Good evening";

if (hour >= 5 && hour < 12) {
	greeting = "Good morning";
} else if (hour >= 12 && hour < 18) {
	greeting = "Good afternoon";
}

const welcome = document.createElement("p");
welcome.textContent = greeting + ", thanks for stopping by!";

document.querySelector("header h3").after(welcome);
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.addEventListener("click", (e) => {
	if (calm) return;
	for (let i = 0; i < 8; i++) {
		const spark = document.createElement("div");
		spark.style.cssText = "position:fixed; width:5px; height:5px; background:#f80; pointer-events:none;";
		spark.style.left = e.clientX + "px";
		spark.style.top = e.clientY + "px";
		document.body.appendChild(spark);
		
		const angle = (i / 8) * Math.PI * 2;
		const x = Math.cos(angle) * 40;
		const y = Math.sin(angle) * 40;
		
		spark.animate(
			[
				{ transform: "translate(0, 0)", opacity: 1 },
				{ transform: `translate(${x}px, ${y}px)`, opacity: 0 }
			],
			{ duration: 450, easing: "ease-out" }
		).onfinish = () => spark.remove();
	}
});
