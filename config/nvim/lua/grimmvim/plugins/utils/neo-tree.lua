return {
  "nvim-neo-tree/neo-tree.nvim",
  branch = "v3.x",
  dependencies = {
    "nvim-lua/plenary.nvim",
    "nvim-tree/nvim-web-devicons",
    "MunifTanjim/nui.nvim",
  },

  config = function()
    local neotree = require("neo-tree")

    neotree.setup({
      close_if_last_window = true,
      enable_git_status = true,
      enable_diagnostics = true,

      default_component_configs = {
        indent = {
          with_expanders = true,
          expander_collapsed = "", -- arrow_closed
          expander_expanded = "", -- arrow_open
        },
        icon = {
          folder_closed = "",
          folder_open = "",
          folder_empty = "",
        },
        git_status = {
          symbols = {
            added = "",
            modified = "",
            deleted = "",
            renamed = "➜",
            untracked = "",
            ignored = "",
            unstaged = "",
            staged = "",
            conflict = "",
          },
        },
      },

      window = {
        position = "left",
        width = 34,
        mappings = {
          ["l"] = "open",
          ["h"] = "close_node",
          ["Z"] = "close_all_nodes",
          ["<cr>"] = "open",
          ["s"] = "open_split",
          ["v"] = "open_vsplit",
          ["<tab>"] = function(state)
            vim.cmd("wincmd p")
          end,
          ["<space>"] = false,
        },
      },

      filesystem = {
        filtered_items = {
          visible = false,
          hide_dotfiles = false,
          hide_gitignored = true,
          hide_by_name = { ".DS_Store" },
        },
        follow_current_file = { enabled = true },
      },

      buffers = {
        follow_current_file = { enabled = true },
      },

      git_status = {
        symbols = {
          ignored = "",
        },
      },

      event_handlers = {
        {
          event = "neo_tree_buffer_enter",
          handler = function()
            vim.opt_local.relativenumber = true
          end,
        },
      },
    })
    -- Auto open neo-tree
    vim.api.nvim_create_autocmd("VimEnter", {
      callback = function()
        if #vim.fn.argv() > 0 then
          require("neo-tree.command").execute({
            action = "open",
            toggle = false,
            dir = vim.loop.cwd(),
          })
        end
      end,
    })
  end,
}
