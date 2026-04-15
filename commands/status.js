const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report on my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Discord message limit is 2000. Truncate to 1800 to be safe and add an indicator if truncated.
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n...[Truncated for Discord limits]...';
                }

                await interaction.editReply(`Here is my current state file:\n\n\`\`\`markdown\n${content}\n\`\`\``);
            } else {
                 await interaction.editReply("It seems I haven't written an AGENTS.md file yet. Strange.");
            }
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Error reading my state file. I might be having an existential crisis.');
        }
    },
};