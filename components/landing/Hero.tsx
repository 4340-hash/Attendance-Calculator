import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-7xl flex-col items-center justify-center px-6 text-center">

        <p className="rounded-full border bg-white px-4 py-1 text-sm font-medium text-blue-600 shadow-sm">
          Smart Attendance Management
        </p>

        <h1 className="mt-6 max-w-4xl text-5xl font-extrabold leading-tight text-slate-900 md:text-7xl">
          Track Your Attendance
          <span className="text-blue-600"> with Confidence</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Never worry about attendance shortage again.
          Calculate attendance instantly, predict shortages,
          plan leaves, and stay eligible for exams.
        </p>

        <div className="mt-10 flex gap-4">
          <Button size="lg">
            Get Started
          </Button>

          <Button variant="outline" size="lg">
            Live Demo
          </Button>
        </div>
<Card className="mt-16 w-full max-w-3xl rounded-3xl border shadow-xl">
  <CardHeader>
    <CardTitle className="text-left text-2xl">
      Student Dashboard Preview
    </CardTitle>
  </CardHeader>

  <CardContent>
    <div className="grid grid-cols-2 gap-6 md:grid-cols-5">

      <div>
        <p className="text-sm text-slate-500">
          Attendance
        </p>

        <h3 className="text-3xl font-bold text-green-600">
          82%
        </h3>
      </div>

      <div>
        <p className="text-sm text-slate-500">
          Classes
        </p>

        <h3 className="text-3xl font-bold">
          180
        </h3>
      </div>

      <div>
        <p className="text-sm text-slate-500">
          Attended
        </p>

        <h3 className="text-3xl font-bold">
          148
        </h3>
      </div>

      <div>
        <p className="text-sm text-slate-500">
          Safe Leaves
        </p>

        <h3 className="text-3xl font-bold text-blue-600">
          10
        </h3>
      </div>

      <div>
        <p className="text-sm text-slate-500">
          Status
        </p>

        <h3 className="text-xl font-bold text-green-600">
          Safe
        </h3>
      </div>

    </div>
  </CardContent>
</Card>
      </div>
    </section>
  );
}