variable "athletic_feeds_project_id" {
  type = string
}

variable "game_reports_project_id" {
  type = string
}

variable "source_path" {
  type    = string
  default = "out"
}

variable "region" {
  type    = string
  default = "us-east4"
}

variable "school_route" {
  type    = string
  default = "groton"
}

variable "athletic_feeds_url" {
  type    = string
  default = null
}

variable "game_reports_url" {
  type    = string
  default = null
}

variable "athletic_feeds_tokens_url" {
  type    = string
  default = null
}

variable "game_reports_tokens_url" {
  type    = string
  default = null
}

variable "screen_styles" {
  type = string
}

variable "all_styles" {
  type = string
}

variable "facstaff" {
  type = string
}

variable "debug" {
  type    = string
  default = "false"
}
