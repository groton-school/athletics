terraform {
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "8.12"
    }
  }
}

provider "google" {
  region = var.region
}

terraform {
  backend "gcs" {
    bucket = "groton-terraform"
    prefix = "veracross/athletics"
  }
}

locals {
  source_path = "${path.root}/../${var.source_path}"
}

module "athletic_feeds" {
  source = "./modules/athletic-feeds"

  project_id   = var.athletic_feeds_project_id
  region       = var.region
  source_path  = local.source_path
  school_route = var.school_route
  app_url      = var.athletic_feeds_url
  tokens_url   = var.athletic_feeds_tokens_url
  debug        = var.debug
}

module "game_reports" {
  source = "./modules/game-reports"

  project_id    = var.game_reports_project_id
  region        = var.region
  source_path   = local.source_path
  database_id   = "app-db"
  school_route  = var.school_route
  app_url       = var.game_reports_url
  tokens_url    = var.game_reports_tokens_url
  all_styles    = var.all_styles
  screen_styles = var.screen_styles
  facstaff      = var.facstaff
  debug         = var.debug
}
