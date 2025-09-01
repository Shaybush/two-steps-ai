import "./index.css";

function App() {
  return (
    <div
      style={{
        backgroundColor: "var(--color-black)",
        color: "var(--color-white)",
        minHeight: "100vh",
      }}
    >
      {/* Navigation Header */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 40px",
          borderBottom: "1px solid var(--color-dark-gray)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "40px",
              height: "40px",
              backgroundColor: "var(--color-blue)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              fontSize: "20px",
            }}
          >
            D
          </div>
          <span style={{ fontSize: "24px", fontWeight: "600" }}>Demo Site</span>
        </div>
        <div style={{ display: "flex", gap: "30px", alignItems: "center" }}>
          <button
            style={{
              background: "none",
              border: "none",
              color: "var(--color-white)",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Home
          </button>
          <button
            style={{
              background: "none",
              border: "none",
              color: "var(--color-gray)",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Services
          </button>
          <button
            style={{
              background: "none",
              border: "none",
              color: "var(--color-gray)",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Projects
          </button>
          <button
            style={{
              backgroundColor: "var(--color-blue)",
              color: "var(--color-white)",
              border: "none",
              padding: "12px 24px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            Contact Us
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        style={{
          padding: "80px 40px",
          textAlign: "center",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div style={{ marginBottom: "20px" }}>
          <span
            style={{
              backgroundColor: "var(--color-blue-light-05)",
              color: "var(--color-blue)",
              padding: "8px 16px",
              borderRadius: "20px",
              fontSize: "14px",
              fontWeight: "500",
            }}
          >
            AI Solutions Tailored for Your Business
          </span>
        </div>
        <h1
          style={{
            fontSize: "64px",
            fontWeight: "700",
            lineHeight: "1.1",
            marginBottom: "30px",
            background:
              "linear-gradient(135deg, var(--color-white) 0%, var(--color-gray) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Always Be Ahead
          <br />
          <span style={{ color: "var(--color-blue)" }}>
            AI Built Just For You
          </span>
        </h1>
        <p
          style={{
            fontSize: "20px",
            color: "var(--color-gray)",
            maxWidth: "600px",
            margin: "0 auto 40px",
            lineHeight: "1.6",
          }}
        >
          At Demo Site, our process is simple: You Bring The Vision,{" "}
          <span style={{ color: "var(--color-white)" }}>
            We Bring It To Life.
          </span>
          <br />
          We craft custom AI solutions, turning complex challenges into seamless
          automation.
        </p>
        <div
          style={{
            display: "flex",
            gap: "20px",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <button
            style={{
              backgroundColor: "var(--color-blue)",
              color: "var(--color-white)",
              border: "none",
              padding: "16px 32px",
              borderRadius: "12px",
              cursor: "pointer",
              fontSize: "18px",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            Book a Call
            <span>→</span>
          </button>
          <button
            style={{
              backgroundColor: "transparent",
              color: "var(--color-white)",
              border: "2px solid var(--color-dark-gray)",
              padding: "16px 32px",
              borderRadius: "12px",
              cursor: "pointer",
              fontSize: "18px",
              fontWeight: "600",
            }}
          >
            View Projects
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section
        style={{
          padding: "80px 40px",
          backgroundColor: "var(--color-darkest-gray-95)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <span
              style={{
                color: "var(--color-blue)",
                fontSize: "14px",
                fontWeight: "600",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              SERVICES
            </span>
            <h2
              style={{
                fontSize: "48px",
                fontWeight: "700",
                color: "var(--color-white)",
                marginTop: "10px",
                marginBottom: "0",
              }}
            >
              Our Services
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
              gap: "40px",
            }}
          >
            {/* Sales Bot */}
            <div
              style={{
                backgroundColor: "var(--color-dark-gray)",
                padding: "40px",
                borderRadius: "16px",
                border: "1px solid var(--color-dark-gray-60)",
                transition: "all 0.3s ease",
              }}
            >
              <h3
                style={{
                  fontSize: "28px",
                  fontWeight: "600",
                  color: "var(--color-white)",
                  marginBottom: "24px",
                }}
              >
                Sales Bot
              </h3>
              <p
                style={{
                  color: "var(--color-gray)",
                  lineHeight: "1.6",
                  marginBottom: "32px",
                  fontSize: "16px",
                }}
              >
                You want to automate your sales process and qualify leads 24/7?
                <br />
                <br />
                Our team of AI experts develop intelligent sales agents that
                handle customer inquiries, qualify prospects, and nurture leads
                through your entire sales funnel.
              </p>
              <button
                style={{
                  backgroundColor: "transparent",
                  color: "var(--color-blue)",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "500",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                Learn more <span>→</span>
              </button>
            </div>

            {/* Marketing Bot */}
            <div
              style={{
                backgroundColor: "var(--color-dark-gray)",
                padding: "40px",
                borderRadius: "16px",
                border: "1px solid var(--color-dark-gray-60)",
                transition: "all 0.3s ease",
              }}
            >
              <h3
                style={{
                  fontSize: "28px",
                  fontWeight: "600",
                  color: "var(--color-white)",
                  marginBottom: "24px",
                }}
              >
                Marketing Bot
              </h3>
              <p
                style={{
                  color: "var(--color-gray)",
                  lineHeight: "1.6",
                  marginBottom: "32px",
                  fontSize: "16px",
                }}
              >
                You want to scale your marketing efforts and engage customers
                automatically?
                <br />
                <br />
                We offer advanced AI solutions to automate your marketing
                campaigns, create personalized content, and manage customer
                engagement across all channels.
              </p>
              <button
                style={{
                  backgroundColor: "transparent",
                  color: "var(--color-purple)",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "500",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                Learn more <span>→</span>
              </button>
            </div>

            {/* Custom CRM */}
            <div
              style={{
                backgroundColor: "var(--color-dark-gray)",
                padding: "40px",
                borderRadius: "16px",
                border: "1px solid var(--color-dark-gray-60)",
                transition: "all 0.3s ease",
              }}
            >
              <h3
                style={{
                  fontSize: "28px",
                  fontWeight: "600",
                  color: "var(--color-white)",
                  marginBottom: "24px",
                }}
              >
                Custom CRM
              </h3>
              <p
                style={{
                  color: "var(--color-gray)",
                  lineHeight: "1.6",
                  marginBottom: "32px",
                  fontSize: "16px",
                }}
              >
                You have defined specific business processes and want a tailored
                solution?
                <br />
                <br />
                Our team of developers is here to build custom CRM systems
                perfectly designed for your unique workflows and business
                requirements.
              </p>
              <button
                style={{
                  backgroundColor: "transparent",
                  color: "var(--color-green)",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "500",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                Learn more <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Demo Section */}
      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <span
              style={{
                color: "var(--color-blue)",
                fontSize: "14px",
                fontWeight: "600",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              INTERACTIVE DEMOS
            </span>
            <h2
              style={{
                fontSize: "48px",
                fontWeight: "700",
                color: "var(--color-white)",
                marginTop: "10px",
                marginBottom: "0",
              }}
            >
              Experience Our Solutions
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "30px",
            }}
          >
            {/* Project Thumbnails */}
            <div
              style={{
                backgroundColor: "var(--color-dark-gray)",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid var(--color-dark-gray-60)",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              <div
                style={{
                  height: "200px",
                  backgroundColor: "var(--color-light-gray)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "18px",
                  color: "var(--color-dark-gray)",
                  fontWeight: "500",
                }}
              >
                Sales Bot Demo
              </div>
              <div style={{ padding: "24px" }}>
                <h3
                  style={{
                    color: "var(--color-white)",
                    fontSize: "20px",
                    fontWeight: "600",
                    marginBottom: "8px",
                  }}
                >
                  Sales Bot Dashboard
                </h3>
                <p
                  style={{
                    color: "var(--color-gray)",
                    fontSize: "14px",
                    lineHeight: "1.5",
                  }}
                >
                  Interactive demo showcasing lead qualification and conversion
                  tracking
                </p>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--color-dark-gray)",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid var(--color-dark-gray-60)",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              <div
                style={{
                  height: "200px",
                  backgroundColor: "var(--color-light-gray)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "18px",
                  color: "var(--color-dark-gray)",
                  fontWeight: "500",
                }}
              >
                Marketing Bot Demo
              </div>
              <div style={{ padding: "24px" }}>
                <h3
                  style={{
                    color: "var(--color-white)",
                    fontSize: "20px",
                    fontWeight: "600",
                    marginBottom: "8px",
                  }}
                >
                  Marketing Automation
                </h3>
                <p
                  style={{
                    color: "var(--color-gray)",
                    fontSize: "14px",
                    lineHeight: "1.5",
                  }}
                >
                  Campaign management and content generation in action
                </p>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--color-dark-gray)",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid var(--color-dark-gray-60)",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              <div
                style={{
                  height: "200px",
                  backgroundColor: "var(--color-light-gray)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "18px",
                  color: "var(--color-dark-gray)",
                  fontWeight: "500",
                }}
              >
                CRM Demo
              </div>
              <div style={{ padding: "24px" }}>
                <h3
                  style={{
                    color: "var(--color-white)",
                    fontSize: "20px",
                    fontWeight: "600",
                    marginBottom: "8px",
                  }}
                >
                  Custom CRM System
                </h3>
                <p
                  style={{
                    color: "var(--color-gray)",
                    fontSize: "14px",
                    lineHeight: "1.5",
                  }}
                >
                  Tailored customer relationship management solution
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
