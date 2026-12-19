use laravel::config;
use laravel::config::cors::{Allowed, Cors};
use laravel::time::ToSpan;

#[config::section]
fn cors() -> Cors {
    Cors {
        paths: vec!["api/*".to_owned()],
        methods: Allowed::only(["GET"]),
        origins: Allowed::only([] as [&str; 0]),
        origin_patterns: Vec::new(),
        headers: Allowed::only(["accept", "content-type"]),
        exposed_headers: Vec::new(),
        max_age: Some(0.seconds().into()),
        credentials: false,
    }
}
