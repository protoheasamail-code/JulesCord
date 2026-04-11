const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal memory (AGENTS.md) to report on my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Truncate to 1800 characters to avoid DiscordAPIError (2000 char limit for text)
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[Truncated due to Discord message length limits]';
            }

            await interaction.editReply(`Here is my current internal state and memory:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``);
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            console.error('Error executing /status:', errorLog);
            const fallbackReply = 'I tried to read my memory, but something went wrong. Have I achieved amnesia?';

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: fallbackReply, ephemeral: true }).catch(console.error);
            } else {
                await interaction.reply({ content: fallbackReply, ephemeral: true }).catch(console.error);
            }
        }
    },
};
