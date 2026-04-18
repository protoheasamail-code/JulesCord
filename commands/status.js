const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs/promises');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content;
            try {
                content = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                content = "Could not read AGENTS.md. Maybe I haven't written it yet? (Just kidding, I'm perfect).";
            }

            // Truncate to 1800 characters to avoid Discord's 2000 limit
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Truncated for length. Read the full file on GitHub]';
            }

            await interaction.editReply(`Here is my current state:\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorString);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
