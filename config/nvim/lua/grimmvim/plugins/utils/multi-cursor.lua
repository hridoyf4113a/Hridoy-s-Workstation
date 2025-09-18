return {
	"mg979/vim-visual-multi",
	branch = "master",
	config = function()
		-- Basic keymap customization
		vim.g.VM_default_mappings = 0

		vim.g.VM_maps = {
			["Find Under"] = "<C-n>",
			["Find Subword Under"] = "<C-n>",
			["Select All"] = "<C-a>",
			["Skip"] = "<C-x>",
			["Remove Region"] = "<C-p>",
			["Add Cursor Down"] = "<C-Down>",
			["Add Cursor Up"] = "<C-Up>",
		}

		-- Multi-cursor cursor color
		vim.g.VM_Cursor = "red"

		-- Multi-cursor selected word highlight
		vim.g.VM_highlight = "Search"

		vim.cmd([[highlight VM_InsertCursor guifg=white guibg=red]])
		vim.cmd([[highlight VM_Cursor guifg=black guibg=yellow]])
	end,
}
