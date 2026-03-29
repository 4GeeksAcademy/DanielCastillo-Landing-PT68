function Jumbotron(props) {
    return (
        <div className="mb-4">
            <div className="container p-3 bg-light border">
                <img src={props.imageurl} className="card-img-top" alt={props.altText} />
                <h1 className="display-5 fw-bold">KIMI ANTONELLI WIN JAPANESE GP!</h1>
                <p className="col-md-8 fs-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga error corporis, quam sunt quidem eveniet et ipsum amet repellendus nihil odio dolores qui recusandae quia reprehenderit necessitatibus illo sequi facilis.</p>
                <button className="btn btn-primary btn-lg" type="button">Call to Action!</button>
            </div>
        </div>
    )
}

export default Jumbotron;