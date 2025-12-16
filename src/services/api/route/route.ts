import { NextResponse } from "next/server";


export default async function routeHandler(req: Request) {

  try {
    const body = await req.json();

    const { controller,action, payload } = body;


    if (!controller || !action) {
      return NextResponse.json(
        { error: "Missing controller name" },
        { status: 400 }
      );
    }

    const module = await import(`@/app/controllers/${controller}Controller`);
    const ControllerClass = module.default || module[Object.keys(module)[0]];
    

    if (!ControllerClass) {
      return NextResponse.json(
        { error: `Controller '${controller}' not found` },
        { status: 404 }
      );
    }
    const controllerInstance = new ControllerClass();

    if (typeof controllerInstance[action] !== "function") {
      return NextResponse.json({ error: `Method '${action}' not found` }, { status: 404 });
    }

    const result = await controllerInstance[action](payload);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("❌ routeHandler Error:", error);
    return NextResponse.json(
      { error: error.message || "Internewewal server error" },
      { status: 500 }
    );
  }
}
