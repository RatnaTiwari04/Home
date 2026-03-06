export default function GreenJobsHomepage() {
  const testimonials = [
    {
      name: "Jennifer Paul",
      text: "GreenJobs made my transition into purpose-driven work much easier. The platform feels focused, calm, and very easy to use.",
    },
    {
      name: "Kavya Patel",
      text: "Uploading my details and exploring opportunities felt smooth. The process is simple and the interface is very clean.",
    },
    {
      name: "Deepak Verma",
      text: "A great platform for discovering meaningful roles. It feels more mission-led than a typical job portal.",
    },
  ];

  const partnerTags = ["Partner 1", "Partner 2", "Solar Mission"];

  return (
    <div className="min-h-screen bg-[#f2f2f2] text-[#2f4630]">
      <div className="mx-auto w-full max-w-400 bg-[#edf3f4] shadow-sm">
        <header className="border-b border-[#d8d8d8] bg-[#f7f7f5] px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-8">
              <div>
                <h1 className="text-4xl font-extrabold leading-none tracking-tight text-[#108a42] sm:text-5xl lg:text-[4rem]">
                  GreenJobs
                </h1>
                <p className="mt-1 text-xs text-[#666] sm:text-sm">Innovate India Pvt. Ltd.</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {partnerTags.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[#eef4ec] px-3 py-1.5 text-xs text-[#59665a] sm:px-4 sm:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:items-end">

              <div className="flex items-center gap-3">
                <button className="rounded-xl border border-[#dfe4de] bg-white px-5 py-2 text-sm font-semibold text-[#108a42] shadow-sm transition hover:bg-[#f3fff6] sm:px-6 sm:py-2.5 sm:text-base">
                  Login
                </button>
                <button className="rounded-xl bg-[#9be69d] px-5 py-2 text-sm font-semibold text-[#18612a] shadow-sm transition hover:bg-[#8ddd90] sm:px-6 sm:py-2.5 sm:text-base">
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        </header>

        <main>
          <section className="px-4 pb-10 pt-14 text-center sm:px-6 sm:pt-16 lg:px-8 lg:pb-16 lg:pt-20">
            <p className="text-sm text-[#5b8f5a] sm:text-base">Realize your career dreams</p>
            <h2
              className="mt-2 text-4xl leading-tight text-[#415b41] sm:text-5xl md:text-6xl lg:text-[5.25rem]"
              style={{ fontFamily: 'Georgia, Times New Roman, serif' }}
            >
              Discover your jobs here
            </h2>

            <div className="mx-auto mt-8 flex w-full max-w-[980px] flex-col gap-3 rounded-[28px] border border-[#cfcfcf] bg-white p-3 shadow-[0_10px_24px_rgba(0,0,0,0.08)] sm:mt-10 sm:p-4 lg:flex-row lg:items-center lg:gap-0 lg:rounded-full">
              <input
                type="text"
                placeholder="Search jobs, keyword or company"
                className="min-w-0 flex-1 rounded-full border border-transparent bg-transparent px-4 py-3 text-sm text-[#666] outline-none placeholder:text-[#8c8c8c] sm:px-6 sm:py-4 sm:text-base"
              />
              <div className="hidden h-10 w-px bg-[#d5d5d5] lg:block" />
              <input
                type="text"
                placeholder="City or pincode"
                className="w-full rounded-full border border-[#ececec] bg-transparent px-4 py-3 text-sm text-[#666] outline-none placeholder:text-[#8c8c8c] sm:px-6 sm:py-4 sm:text-base lg:w-[260px] lg:border-0"
              />
              <button className="rounded-full bg-[#6c6c6c] px-8 py-3 text-sm font-medium text-white transition hover:bg-[#5c5c5c] sm:px-10 sm:py-4 sm:text-base">
                Search
              </button>
            </div>
          </section>

          <section className="px-6 pb-10 pt-14 text-center sm:px-10 lg:px-8 lg:pb-14 lg:pt-20">
            <p className="text-sm text-[#5b8f5a] sm:text-base">Your Career. Your Move. Your Future.</p>
            <h3
              className="mx-auto mt-2 max-w-[1000px] text-3xl leading-tight text-[#415441] sm:text-4xl md:text-5xl lg:text-[4rem]"
              style={{ fontFamily: 'Georgia, Times New Roman, serif' }}
            >
              Your Career. Your Move. Your Future.
            </h3>
            <p className="mx-auto mt-4 max-w-[900px] text-sm leading-7 text-[#4f5961] sm:text-base md:text-lg">
              Upload your portfolio, explore opportunities, and get hired faster. One job post on
              GreenJobs reaches 500+ skilled professionals.
            </p>
          </section>

          <section className="px-4 pb-10 sm:px-6 lg:px-8 lg:pb-14">
            <div className="relative mx-auto flex min-h-[170px] max-w-[1120px] overflow-hidden rounded-[6px] bg-gradient-to-r from-[#f3f6e9] via-[#f3f3df] to-[#dfe9f5] sm:min-h-[220px] lg:min-h-[260px]">
              <div className="absolute left-0 top-0 h-full w-[6px] bg-[#ffb000] sm:w-[8px]" />
              <div className="flex w-full flex-col justify-center px-8 pr-32 sm:px-12 sm:pr-52 lg:px-16 lg:pr-72">
                <div className="text-2xl font-extrabold uppercase leading-none tracking-tight text-[#171717] sm:text-4xl lg:text-[3rem]">
                  MORE THAN JOBS.
                </div>
                <div className="mt-2 text-2xl font-extrabold uppercase leading-none tracking-tight text-[#74b437] sm:text-4xl lg:text-[3rem]">
                  IT&apos;S A MISSION.
                </div>
                <p className="mt-4 max-w-[420px] text-xs leading-5 text-[#555] sm:text-sm sm:leading-6 lg:text-base">
                  Explore careers for passionate individuals with causes that matter and work that
                  creates real impact.
                </p>
              </div>

              <div className="absolute right-20 top-0 hidden h-full w-6 skew-x-[-24deg] bg-[#8ac43b] sm:block lg:w-8" />

              <div className="absolute right-0 top-0 flex h-full w-[120px] items-center gap-2 px-3 sm:w-[220px] sm:gap-3 sm:px-5 lg:w-[320px] lg:gap-4 lg:px-6">
                <div className="h-[50px] w-[34px] bg-[#c7d7e2] sm:h-[90px] sm:w-[58px] lg:h-[120px] lg:w-[76px]" />
                <div className="h-[62px] w-[40px] bg-[#9fb8c9] sm:h-[110px] sm:w-[78px] lg:h-[150px] lg:w-[100px]" />
                <div className="h-[50px] w-[32px] bg-[#5b6d86] sm:h-[90px] sm:w-[54px] lg:h-[120px] lg:w-[72px]" />
              </div>
            </div>
          </section>

          <section className="px-6 pt-4 text-center sm:px-8 lg:px-8 lg:pt-8">
            <p className="text-sm text-[#5b8f5a] sm:text-base">Simple Process</p>
            <h3
              className="mt-2 text-3xl leading-tight text-[#415441] sm:text-4xl md:text-5xl lg:text-[3.75rem]"
              style={{ fontFamily: 'Georgia, Times New Roman, serif' }}
            >
              Effortless Process
              <br />
              Optimal Results
            </h3>
          </section>

          <section className="px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-12">
            <div className="mx-auto max-w-[1280px] bg-[#d7f7d6] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
                <div className="flex items-center justify-center gap-4 lg:gap-6">
                  <div className="flex h-[90px] w-[90px] items-center justify-center bg-[#c8c8c8] text-sm text-[#333] sm:h-[120px] sm:w-[120px] sm:text-base lg:h-[150px] lg:w-[150px]">
                    img 1
                  </div>
                  <div className="text-sm leading-5 text-[#3b573b] sm:text-base lg:text-lg">
                    Complete your
                    <br />
                    profile
                  </div>
                  <div className="text-xl text-[#3b573b] sm:text-2xl">→</div>
                </div>

                <div className="flex items-center justify-center gap-4 lg:gap-6">
                  <div className="flex h-[90px] w-[90px] items-center justify-center bg-[#c8c8c8] text-sm text-[#333] sm:h-[120px] sm:w-[120px] sm:text-base lg:h-[150px] lg:w-[150px]">
                    img 2
                  </div>
                  <div className="text-sm leading-5 text-[#3b573b] sm:text-base lg:text-lg">
                    Portfolio
                    <br />
                    Upload
                  </div>
                  <div className="text-xl text-[#3b573b] sm:text-2xl">→</div>
                </div>

                <div className="flex items-center justify-center gap-4 lg:gap-6">
                  <div className="flex h-[90px] w-[90px] items-center justify-center bg-[#c8c8c8] text-sm text-[#333] sm:h-[120px] sm:w-[120px] sm:text-base lg:h-[150px] lg:w-[150px]">
                    img 3
                  </div>
                  <div className="text-sm leading-5 text-[#3b573b] sm:text-base lg:text-lg">
                    Scheduling
                    <br />
                    Interview
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="px-6 pb-12 text-center sm:px-8 lg:px-8 lg:pb-16">
            <p className="text-sm text-[#5b8f5a] sm:text-base">Success Experience</p>
            <h3
              className="mt-2 text-2xl leading-tight text-[#415441] sm:text-4xl md:text-5xl lg:text-[3.5rem]"
              style={{ fontFamily: 'Georgia, Times New Roman, serif' }}
            >
              Insights from GreenJobs users
            </h3>

            <div className="mx-auto mt-8 grid max-w-[1220px] grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {testimonials.map((item) => (
                <div
                  key={item.name}
                  className="bg-[#fff3f2] p-5 text-left shadow-[0_2px_10px_rgba(0,0,0,0.06)] sm:p-6 lg:p-7"
                >
                  <div className="text-xl text-[#f08148] sm:text-2xl">❝</div>
                  <p className="mt-3 min-h-[110px] text-sm leading-6 text-[#555] sm:min-h-[130px] sm:text-[15px] lg:min-h-[150px] lg:text-base lg:leading-7">
                    {item.text}
                  </p>
                  <div className="mt-4 text-sm text-[#f39b41] sm:text-base">★★★★★</div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-[#d8c3a5]" />
                    <div>
                      <div className="text-sm font-semibold text-[#444] sm:text-base">{item.name}</div>
                      <div className="text-xs text-[#777] sm:text-sm">GreenJobs User</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 text-xl tracking-[6px] text-[#4a4a4a]">...</div>
          </section>
        </main>

        <footer className="mt-8 bg-gradient-to-b from-[#4c4c4c] to-[#242424] px-4 py-8 text-white sm:px-6 sm:py-10 lg:px-8 lg:py-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            <div>
              <div className="text-lg font-bold text-[#4acc73] sm:text-xl">Green Jobs</div>
              <p className="mt-3 text-sm leading-6 text-[#d6d6d6]">
                Emerging workforce hub for impactful opportunities and sustainable careers.
              </p>
            </div>

            <div>
              <div className="text-sm font-semibold sm:text-base">Quick Links</div>
              <div className="mt-3 space-y-2 text-sm text-[#d6d6d6]">
                <div>Home</div>
                <div>About Us</div>
                <div>Blogs</div>
                <div>Contact Us</div>
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold sm:text-base">For Recruiters</div>
              <div className="mt-3 space-y-2 text-sm text-[#d6d6d6]">
                <div>Sign in / Sign up</div>
                <div>Post Jobs</div>
                <div>Notification</div>
                <div>Feedback</div>
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold sm:text-base">For Job Seekers</div>
              <div className="mt-3 space-y-2 text-sm text-[#d6d6d6]">
                <div>Explore jobs</div>
                <div>Resources</div>
                <div>Tips &amp; Blogs</div>
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold sm:text-base">Contact</div>
              <div className="mt-3 space-y-2 text-sm leading-6 text-[#d6d6d6]">
                <div>123 XYZ ROAD, NEW DELHI</div>
                <div>contact@greenjobs.in</div>
                <div>Mon–Sat 9 AM to 6 PM</div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
