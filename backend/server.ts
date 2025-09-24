import { Application, Router, Context } from "https://deno.land/x/oak@v17.1.6/mod.ts";
import { oakCors } from "https://deno.land/x/cors@v1.2.2/mod.ts";

const app = new Application();
const router = new Router();

const FILE_PATH = "./registrations.json";

interface Registration {
  id: string;
  name: string;
  email: string;
  event: string;
  createdAt: string;
  active: boolean;
}

// --- Helper: get JSON body safely
export async function getJson<T>(ctx: Context): Promise<T | null> {
  try {
    const body: any = ctx.request.body; 
    if (!body?.type || body.type !== "json") return null;
    return await body.value as T;
  } catch {
    return null;
  }
}


// --- Read registrations
async function readRegistrations(): Promise<Registration[]> {
  try {
    const data = await Deno.readTextFile(FILE_PATH);
    const regs = JSON.parse(data) as Registration[];
    return regs.map(r => ({ ...r, active: r.active ?? true }));
  } catch {
    return [];
  }
}

// --- Write registrations
async function writeRegistrations(registrations: Registration[]) {
  await Deno.writeTextFile(FILE_PATH, JSON.stringify(registrations, null, 2));
}

// --- GET /registrations
router.get("/registrations", async (ctx) => {
  const registrations = await readRegistrations();
  ctx.response.status = 200;
  ctx.response.body = registrations;
});

// --- POST /registrations
router.post("/registrations", async (ctx) => {
  const data = await getJson<{ name: string; email: string; event: string }>(ctx);

  if (!data?.name || !data?.email || !data?.event) {
    ctx.response.status = 400;
    ctx.response.body = { error: "Missing required fields" };
    return;
  }

  const registrations = await readRegistrations();
  const newEntry: Registration = {
    id: crypto.randomUUID(),
    name: data.name,
    email: data.email,
    event: data.event,
    createdAt: new Date().toISOString(),
    active: true,
  };

  registrations.push(newEntry);
  await writeRegistrations(registrations);

  ctx.response.status = 201;
  ctx.response.body = { success: true, registration: newEntry };
});

// --- PATCH /registrations/:id
router.patch("/registrations/:id", async (ctx) => {
  const id = ctx.params.id;
  if (!id) {
    ctx.response.status = 400;
    ctx.response.body = { error: "Missing ID" };
    return;
  }

  const data = await getJson<Partial<Registration>>(ctx);
  if (!data) {
    ctx.response.status = 400;
    ctx.response.body = { error: "Invalid JSON" };
    return;
  }

  const registrations = await readRegistrations();
  const index = registrations.findIndex(r => r.id === id);
  if (index === -1) {
    ctx.response.status = 404;
    ctx.response.body = { error: "Registration not found" };
    return;
  }

  const allowedFields: (keyof Registration)[] = ["name", "email", "event", "active"];
  const updates: Partial<Registration> = {};

  for (const key of allowedFields) {
    if (key in data) {
      const value = data[key];
      if (
        (key === "name" || key === "email" || key === "event") && typeof value === "string" ||
        key === "active" && typeof value === "boolean"
      ) {
        updates[key] = value as any;
      }
    }
  }

  registrations[index] = { ...registrations[index], ...updates };
  await writeRegistrations(registrations);

  ctx.response.status = 200;
  ctx.response.body = { success: true, registration: registrations[index] };
});

// Handle preflight OPTIONS requests globally
router.options("/(.*)", (ctx) => {
  ctx.response.status = 204; // No Content
  ctx.response.headers.set("Access-Control-Allow-Origin", "*");
  ctx.response.headers.set("Access-Control-Allow-Methods", "GET, POST, PATCH, OPTIONS");
  ctx.response.headers.set("Access-Control-Allow-Headers", "Content-Type");
});

// --- Apply CORS correctly for frontend fetchesapp.use(oakCors({
app.use(oakCors({  
  origin: "*",
  methods: ["GET", "POST", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
}));

app.use(router.routes());
app.use(router.allowedMethods());

console.log("Deno server running on http://localhost:8000");
await app.listen({ port: 8000 });
