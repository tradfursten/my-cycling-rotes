export function getRoutes() {
  return new Promise(resolve => {
    resolve([
      {
        id: "till_navet",
        name: "Till navet"
      },
      {
        id: "nyaste",
        name: "Nyaste slingan"
      },
      {
        id: "aslundan",
        name: "Åslundan"
      },
      {
        id: "brandt",
        name: "Brandtbacken"
      },
      {
        id: "flowet",
        name: "Flowet"
      },
    ]);
  });
}

const timeout = ms => new Promise(res => setTimeout(res, ms));

export async function getRoute(id) {
  try {
    if (!id) {
      throw new Error('error');
    }

    // await timeout(2000);

    return await fetch(`/saevarkartor/routes/${id}.gpx`)
      .then(response => response.text());
  } catch (e) {

  }
}