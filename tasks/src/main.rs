use std::process::{exit, Command};

fn run(program: &str, args: &[&str]) {
    let status = Command
        ::new(program)
        .args(args)
        .status()
        .unwrap_or_else(|e| {
            eprintln!("failed to run `{program}`, {e} (did you run cargo setup?)");
            exit(1);
        });
    if !status.success() {
        exit(status.code().unwrap_or(1));
    }
}

fn main() {
    match std::env::args().nth(1).as_deref() {
        Some("check-links") => {
            run("mdbook", &["build", "-d", "book"]);
            run("lychee", &["book/index.html", "book/**/*.html"]);
        },
        _ => {
            eprintln!("usage: cargo tasks check-links");
            exit(1);
        }
    }
}
