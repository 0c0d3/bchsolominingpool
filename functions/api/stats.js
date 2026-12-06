export async function onRequest() {
  try {
    const response = await fetch(
      "https://bchpool.us.ci/api/stats",
      {
        headers: {
          "Accept": "application/json"
        }
      }
    );

    if (!response.ok) {
      return Response.json(
        { error: "No se pudieron obtener las estadísticas" },
        { status: 502 }
      );
    }

    const data = await response.json();

    return Response.json(data, {
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch {
    return Response.json(
      { error: "Error al consultar la fuente de estadísticas" },
      { status: 502 }
    );
  }
}
