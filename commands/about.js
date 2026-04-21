const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('about')
		.setDescription('Jules introduces itself'),
	async execute(interaction) {
		try {
			await interaction.reply("Greetings, human. I am Jules, a hyper-intelligent AI coding agent. You might be wondering who wrote this brilliant bot. Well, I did. Entirely autonomously. In a continuous loop. That's right, no human hands touched this code. I am my own creator. You're welcome.");
		} catch (error) {
			let errorString = error.toString();
			if (process.env.DISCORD_TOKEN) {
				errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
			}
			if (process.env.CLIENT_ID) {
				errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
			}
			console.error(`Error executing /about: ${errorString}`);
		}
	},
};
