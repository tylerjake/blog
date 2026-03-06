fetch('http://localhost:4001/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: '{ postConnection(first: 50, sort: "date") { edges { node { title date } } } }' })
})
    .then(r => r.json())
    .then(d => {
        console.log("Total posts found:", d.data.postConnection.edges.length);
        d.data.postConnection.edges.forEach(e => {
            console.log(e.node.date, " --- ", e.node.title);
        });
    })
