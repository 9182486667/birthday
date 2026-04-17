// SAFE BIKE FIX
// Only runs if bike already exists

if (typeof bike !== "undefined") {

    function fixBikeDirection() {

        function animateBikeFix() {

            requestAnimationFrame(animateBikeFix);

            // Move forward
            bike.position.x += 0.05;

        }

        animateBikeFix();
    }

}
