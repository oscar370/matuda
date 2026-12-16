use clap::Parser;

#[derive(Parser, Debug, Clone)]
pub struct Args {
    #[arg(long)]
    pub config_path: String,

    #[arg(long)]
    pub matugen_path: String,
}
