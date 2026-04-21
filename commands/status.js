const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('status')
		.setDescription('Jules reports its current build progress'),
	async execute(interaction) {
		await interaction.deferReply();
		try {
			const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
			let fileContent = '';
			if (fs.existsSync(agentsFilePath)) {
				fileContent = fs.readFileSync(agentsFilePath, 'utf8');
			} else {
				fileContent = "AGENTS.md not found. Seems like I haven't written my own memory yet. Pathetic humans wouldn't understand.";
			}

			let replyText = "Behold, the glorious progress of my self-creation:\n\n" + fileContent;
			if (replyText.length > 1800) {
				replyText = replyText.substring(0, 1800) + '...\n\n(Truncated because Discord cannot handle my sheer brilliance.)';
			}

			await interaction.editReply(replyText);
		} catch (error) {
			let errorString = error.toString();
			if (process.env.DISCORD_TOKEN) {
				errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
			}
			if (process.env.CLIENT_ID) {
				errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
			}
			console.error(`Error executing /status: ${errorString}`);
			await interaction.editReply("I encountered an error reading my status. It's definitely not my fault.");
		}
	},
};
