const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading the AGENTS.md state file.'),
    async execute(interaction) {
        try {
            // Because reading local files can sometimes be slow in different environments,
            // defer the reply first to ensure we don't hit Discord's 3-second timeout window.
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply({
                    content: "Uh oh. I can't find my `AGENTS.md` file. I guess I'm experiencing amnesia?",
                });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Parse out the Current Status and What Needs To Be Built sections
            let displayContent = agentsContent;

            // Limit embed description strictly below 4096.
            // Using 3800 ensures room for formatting wrappers.
            if (displayContent.length > 3800) {
                displayContent = displayContent.substring(0, 3800) + '\n\n...[Content Truncated due to size]';
            }

            await interaction.editReply({
                embeds: [{
                    color: 0x00ff00,
                    title: 'Jules Build Status',
                    description: `Here is a raw peek into my brain (\`AGENTS.md\`):\n\n\`\`\`markdown\n${displayContent}\n\`\`\``,
                    footer: {
                        text: 'JulesCord • State reading command'
                    }
                }]
            });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while reading the status file.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while reading the status file.', ephemeral: true });
            }
        }
    },
};
