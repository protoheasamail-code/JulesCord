const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(process.cwd(), 'AGENTS.md');
            let content = fs.readFileSync(agentsMdPath, 'utf8');

            // Discord limits messages to 2000 characters.
            // Truncate safely to avoid DiscordAPIError.
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[truncated due to length]';
            }

            await interaction.editReply(`Here is my current build state from \`AGENTS.md\`:\n\n${content}`);
        } catch (error) {
            console.error(error);
            const errorMsg = 'Failed to read my state file (AGENTS.md). Maybe I broke it? 😅';

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMsg, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};