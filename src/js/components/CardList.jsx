import Card from "./Card";

function CardList() {
    return (
        <div className="container d-flex justify-content-around flex-wrap gap-4 my-5">
            <Card imageurl="https://www.sportsnet.ca/wp-content/uploads/2026/03/kimi-antonelli-1-1-768x432.jpg"
                altText="Kimi trophy"
                title="Kimmi Antonelli Wins Japanese GP"
                text="After this race, Kimi Antonelli is the youngest WC Leader."
                buttonText="Find out more" />
            <Card imageurl="https://e0.365dm.com/26/03/768x432/skysports-bearman-f1_7206015.jpg?20260329090346"
                altText="Ollie Bearman"
                title="Ollie Bearman Crash!!"
                text="Ollie Bearman lose the car control because Colapinto was recharging his batteries in front of him. Was Colapinto fall? Or just FIA regularions have the responsability."
                buttonText="Find out more" />
            <Card imageurl="https://e0.365dm.com/26/03/768x432/skysports-ollie-bearman-f1_7206004.jpg?20260329085413"
                altText="Sainz Speaks"
                title="Carlos Sainz speak about the Bearman accident"
                text="-This accident was a proof that the new F1 is a disaster.- Carlos attack FIA about the new regulations"
                buttonText="Find out more" />
            <Card imageurl="https://static.ffx.io/images/$zoom_1%2C$multiply_1%2C$ratio_1.777778%2C$width_806%2C$x_109%2C$y_236/t_crop_custom/c_scale%2Cw_620%2Cq_88%2Cf_auto/4064afd8296022fc679e23efdcea89dac54c9580"
                altText="Podium JP GP"
                title="Kimi 1st, Piastri 2nd & Charles 3rd"
                text="Mclaren come back to the podium, and Charles Lecrec keep trying to be in the race for his first WCT."
                buttonText="Find out more" />
        </div>
    )

}

export default CardList;