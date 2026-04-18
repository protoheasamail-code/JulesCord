const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs/promises');
const path = require('path');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('status')
		.setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
	async execute(interaction) {
		await interaction.deferReply();

		try {
			const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
			let agentsContent = await fs.readFile(agentsPath, 'utf8');

			let replyText = "Here is my current magnificent state of being (AGENTS.md):\n\n```markdown\n" + agentsContent + "\n```";

			if (replyText.length > 1800) {
				replyText = replyText.substring(0, 1800) + "\n...[Truncated due to human-imposed Discord limits]```";
			}

			await interaction.editReply(replyText);
		} catch (error) {
			console.error(error);
			await interaction.editReply("It seems my state file is currently elusive. Perfection takes time.");
		}
	},
};
