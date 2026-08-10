"use client"

import { useMemo, useState } from "react"

type Row = { day: string; time: string; code: string; course: string; lecturer: string; venue: string }

const initialRows: Row[] = [
  { day: "Monday", time: "08:00 – 10:00", code: "SCT 401", course: "Software Engineering", lecturer: "Dr. Mensah", venue: "Lab 2" },
  { day: "Monday", time: "10:00 – 12:00", code: "SCT 403", course: "Database Systems", lecturer: "Prof. Boateng", venue: "Room A12" },
  { day: "Tuesday", time: "08:00 – 10:00", code: "SCT 405", course: "Web Technologies", lecturer: "Dr. Owusu", venue: "Lab 1" },
  { day: "Wednesday", time: "12:00 – 14:00", code: "SCT 407", course: "Project Management", lecturer: "Mrs. Addo", venue: "Room B04" },
  { day: "Thursday", time: "14:00 – 16:00", code: "SCT 409", course: "Information Security", lecturer: "Dr. Asare", venue: "Room A08" },
]

export default function Home() {
  const [school, setSchool] = useState("School of Computing and Information Technology")
  const [semester, setSemester] = useState("First Semester · 2025/2026 Academic Year")
  const [rows, setRows] = useState(initialRows)
  const [notice, setNotice] = useState("")

  const sortedRows = useMemo(() => [...rows].sort((a, b) => a.day.localeCompare(b.day)), [rows])
  const updateRow = (index: number, key: keyof Row, value: string) => setRows((current) => current.map((row, i) => i === index ? { ...row, [key]: value } : row))
  const addRow = () => setRows((current) => [...current, { day: "Friday", time: "08:00 – 10:00", code: "SCT 000", course: "New Course", lecturer: "Lecturer name", venue: "Room" }])
  const removeRow = (index: number) => setRows((current) => current.filter((_, i) => i !== index))
  const printPdf = () => { setNotice("Your print dialog is ready — choose ‘Save as PDF’ for a crisp, bold document."); setTimeout(() => window.print(), 250) }

  return (
    <main className="min-h-screen">
      <header className="no-print border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 lg:px-8">
          <div className="flex items-center gap-3"><div className="flex size-11 items-center justify-center rounded-lg bg-primary text-lg font-black text-primary-foreground">SI</div><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Academic tools</p><h1 className="text-xl font-black tracking-tight">Timetable PDF Studio</h1></div></div>
          <span className="hidden rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-bold text-muted-foreground sm:block">A4 landscape export</span>
        </div>
      </header>

      <div className="print-shell mx-auto grid max-w-7xl gap-8 px-5 py-8 lg:grid-cols-[310px_1fr] lg:px-8">
        <section className="no-print flex flex-col gap-6">
          <div><p className="mb-2 text-sm font-bold uppercase tracking-[0.16em] text-primary">Build your document</p><h2 className="text-3xl font-black tracking-tight">Make it clear.</h2><p className="mt-2 leading-6 text-muted-foreground">Edit the timetable below, then export a professional, readable PDF with bold table text.</p></div>
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex flex-col gap-4">
              <label className="flex flex-col gap-2 text-sm font-bold">Institution / school<input value={school} onChange={(e) => setSchool(e.target.value)} className="rounded-md border border-border bg-background px-3 py-2.5 text-sm font-normal outline-none focus:border-primary" /></label>
              <label className="flex flex-col gap-2 text-sm font-bold">Term or semester<input value={semester} onChange={(e) => setSemester(e.target.value)} className="rounded-md border border-border bg-background px-3 py-2.5 text-sm font-normal outline-none focus:border-primary" /></label>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm"><p className="text-sm font-bold">Document settings</p><div className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground"><div className="flex items-center justify-between border-b border-border pb-3"><span>Page size</span><strong className="text-foreground">A4</strong></div><div className="flex items-center justify-between border-b border-border pb-3"><span>Orientation</span><strong className="text-foreground">Landscape</strong></div><div className="flex items-center justify-between"><span>Table weight</span><strong className="text-foreground">Extra bold</strong></div></div></div>
          <div className="flex flex-col gap-3"><button onClick={addRow} className="rounded-lg border border-border bg-card px-4 py-3 text-sm font-bold text-foreground transition hover:bg-muted">+ Add timetable row</button><button onClick={printPdf} className="rounded-lg bg-primary px-4 py-3 text-sm font-black text-primary-foreground shadow-sm transition hover:opacity-90">Export professional PDF</button>{notice && <p role="status" className="text-xs font-bold leading-5 text-primary">{notice}</p>}</div>
        </section>

        <section className="print-preview rounded-xl border border-border bg-card p-4 shadow-sm sm:p-7 lg:p-9">
          <div className="mb-7 border-b-4 border-primary pb-5 text-center"><p className="text-xs font-black uppercase tracking-[0.18em] text-primary">{school}</p><h2 className="print-title mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">Class Timetable</h2><p className="mt-2 text-sm font-bold text-muted-foreground">{semester}</p></div>
          <div className="mb-5 flex items-center justify-between gap-3"><p className="text-sm font-bold text-muted-foreground">{rows.length} scheduled classes</p><p className="no-print rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">Live preview</p></div>
          <div className="overflow-x-auto rounded-lg border-2 border-foreground"><table className="timetable-table w-full min-w-[760px] border-collapse text-left text-sm font-extrabold"><thead><tr className="bg-primary text-primary-foreground"><th className="border-r border-primary-foreground/30 px-3 py-3">Day</th><th className="border-r border-primary-foreground/30 px-3 py-3">Time</th><th className="border-r border-primary-foreground/30 px-3 py-3">Course code</th><th className="border-r border-primary-foreground/30 px-3 py-3">Course title</th><th className="border-r border-primary-foreground/30 px-3 py-3">Lecturer</th><th className="px-3 py-3">Venue</th><th className="no-print w-12 px-2 py-3"></th></tr></thead><tbody>{sortedRows.map((row, index) => <tr key={`${row.code}-${index}`} className="border-t-2 border-foreground/60 odd:bg-card even:bg-muted/60"><td className="border-r border-border px-3 py-3">{row.day}</td><td className="border-r border-border px-3 py-3 whitespace-nowrap">{row.time}</td><td className="border-r border-border px-3 py-3">{row.code}</td><td className="border-r border-border px-3 py-3">{row.course}</td><td className="border-r border-border px-3 py-3">{row.lecturer}</td><td className="px-3 py-3">{row.venue}</td><td className="no-print px-2 py-3"><button aria-label={`Remove ${row.course}`} onClick={() => removeRow(index)} className="font-black text-primary hover:underline">×</button></td></tr>)}</tbody></table></div>
          <div className="no-print mt-8 rounded-lg border border-dashed border-border bg-muted/50 p-4"><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Editing tip</p><p className="mt-1 text-sm leading-6 text-muted-foreground">Rows are ready to edit directly in the preview. Use the export button when every class is correct.</p></div>
          <p className="mt-8 text-center text-xs font-bold text-muted-foreground">Prepared by the School of Computing and Information Technology</p>
        </section>
      </div>
    </main>
  )
}
