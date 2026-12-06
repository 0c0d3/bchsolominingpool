export async function onRequest() {
  try {
    const response = await fetch(
      "https://bchpool.us.ci/api/users",
      {
        headers: { "Accept": "application/json" }
      }
    );

    if (!response.ok) {
      return Response.json(
        { error: "No se pudieron obtener los mineros" },
        { status: 502 }
      );
    }

    const data = await response.json();

    const users = (data.users || [])
      .filter(user => Number(user.workers) > 0)
      .map((user, index) => {
        const { user: wallet, ...safeUser } = user;
        return {
          ...safeUser,
          user: `Miner ${index + 1}`
        };
      });

    return Response.json(
      {
        pool: data.pool,
        users,
        timestamp: data.timestamp
      },
      {
        headers: {
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff"
        }
      }
    );
  } catch {
    return Response.json(
      { error: "Error al consultar los mineros" },
      { status: 502 }
    );
  }
}
