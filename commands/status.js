const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress and reads AGENTS.md at runtime.'),
    async execute(interaction) {
        try {
            // Discord gives us 3 seconds to reply or defer. Defer it so we have time to read files and process.
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsFilePath)) {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                agentsContent = 'Uh oh. AGENTS.md is missing. Did someone delete my memory?';
            }

            // Discord embed descriptions have a strict 4096 character limit.
            // Truncating safely to 3800 to leave room for the wrapper markdown.
            let truncatedContent = agentsContent;
            if (truncatedContent.length > 3800) {
                truncatedContent = truncatedContent.substring(0, 3800) + '\n\n... [TRUNCATED] ...';
            }

            await interaction.editReply({
                embeds: [{
                    color: 0xffa500, // Orange
                    title: 'Current Status: JulesCord Build Progress',
                    description: `Here is a live look at my \`AGENTS.md\` state file:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``,
                    footer: {
                        text: 'Jules is continuously building this bot in 15-minute intervals.'
                    }
                }]
            });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
